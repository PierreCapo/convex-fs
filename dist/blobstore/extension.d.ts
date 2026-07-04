/**
 * Returns the canonical file extension (including the leading dot) for a
 * Content-Type, or an empty string when the type is unknown. Content-Type
 * parameters (e.g. `; charset=utf-8`) and casing are ignored.
 *
 * @example
 * extensionForContentType("video/mp4") // ".mp4"
 * extensionForContentType("image/jpeg; charset=binary") // ".jpg"
 * extensionForContentType("application/octet-stream") // ""
 */
export declare function extensionForContentType(contentType: string): string;
//# sourceMappingURL=extension.d.ts.map