// Create the static Lab's local, lazy-loaded module. Keep the parsers' licenses.
import {build} from "esbuild";
import {readFileSync} from "node:fs";
const notice = ["csv-parse","yaml"].map(pkg =>
  pkg + "\n" + readFileSync("node_modules/" + pkg + "/LICENSE","utf8")).join("\n");
await build({
  entryPoints:["practice-file.mjs"], outfile:"dist/practice-file.mjs",
  format:"esm", platform:"browser", target:"es2020", bundle:true, minify:true,
  banner:{js:"/*! Generated from star-voting-library/YAML_library/validation via npm ci and npm run build.\n"+notice+"*/"}
});
