import * as CliError from "effect/cli/CliError";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Tar from "effect/encoding/Tar";
import * as FileSystem from "effect/FileSystem";
import * as HttpClient from "effect/http/HttpClient";
import * as HttpClientRequest from "effect/http/HttpClientRequest";
import * as HttpClientResponse from "effect/http/HttpClientResponse";
import * as Layer from "effect/Layer";
import * as Path from "effect/Path";
import * as Stream from "effect/Stream";

import * as zlib from "node:zlib";

import type { TemplateType } from "./Domain.ts";

import * as NodeStream from "@effect/platform-node/NodeStream";

/**
 * Whether a path from the repository tarball is needed to scaffold the
 * template: the template itself plus the package.json of every package, which
 * is where the template's `@efffrida/*` versions are read from. Paths that
 * could escape the directory they are extracted to are never needed.
 */
const isNeeded = (tarballPath: string, template: TemplateType): boolean => {
    // The first segment is the tarball's top level directory, e.g.
    // efffrida-main
    const segments = tarballPath.split(/[\\/]/);
    const [, root, name, file, ...rest] = segments;
    return (
        !segments.includes("..") &&
        ((root === "templates" && name === template) ||
            (root === "packages" && file === "package.json" && rest.length === 0))
    );
};

export class GitHub extends Context.Service<GitHub>()("create-efffrida-app/GitHub", {
    make: Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const path = yield* Path.Path;
        const codeloadClient = (yield* HttpClient.HttpClient).pipe(
            HttpClient.filterStatusOk,
            HttpClient.mapRequest(
                HttpClientRequest.prependUrl("https://codeload.github.com/leonitousconforti/efffrida")
            )
        );

        /**
         * Downloads the efffrida repository at `ref` into a scoped temporary
         * directory, keeping the repository layout but only the files that
         * {@link isNeeded} selects. Returns the temporary directory.
         */
        const downloadRepository = Effect.fn("GitHub.downloadRepository")(function* (
            ref: string,
            template: TemplateType
        ) {
            const directory = yield* fs.makeTempDirectoryScoped({ prefix: "create-efffrida-app-" });
            yield* codeloadClient.get(`/tar.gz/${ref}`).pipe(
                HttpClientResponse.stream,
                NodeStream.pipeThroughSimple(() => zlib.createGunzip()),
                Stream.pipeThroughChannel(Tar.decode()),
                Stream.filter(({ header }) => header.type === "File" && isNeeded(header.path, template)),
                Stream.runForEach(
                    Effect.fnUntraced(function* ({ body, header }) {
                        const file = path.join(directory, header.path.slice(header.path.indexOf("/") + 1));
                        yield* fs.makeDirectory(path.dirname(file), { recursive: true });
                        yield* Stream.run(body, fs.sink(file, { mode: header.mode }));
                    })
                ),
                Effect.mapError(
                    (cause) =>
                        new CliError.UserError({
                            cause,
                            userMessage: `Failed to download template '${template}' from ref '${ref}' of the efffrida repository, use --ref to pick another branch, tag or commit`,
                        })
                )
            );
            return directory;
        });

        return {
            downloadRepository,
        } as const;
    }),
}) {
    static readonly layer = Layer.effect(this, this.make);
}
