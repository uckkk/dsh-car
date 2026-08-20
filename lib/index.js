import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "中非共和国国";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "country_info",
    description: "返回 中非共和国（Central African Republic）的首都、人口（万）、货币与大洲。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { name: "Central African Republic（中非共和国）", capital: "班吉", population_wan: 550, currency: "XAF", continent: "非洲" } }))(args),
  }));
}

export { apply, inject, name };
