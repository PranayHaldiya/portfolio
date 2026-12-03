import {
  type SimpleIcon,
  siBetterauth,
  siClaude,
  siCloudflare,
  siCloudflareworkers,
  siCursor,
  siDocker,
  siDrizzle,
  siElevenlabs,
  siEthereum,
  siExpo,
  siExpress,
  siFastapi,
  siFlydotio,
  siGithubactions,
  siGooglegemini,
  siGrafana,
  siJavascript,
  siKubernetes,
  siLangchain,
  siLanggraph,
  siMeta,
  siModelcontextprotocol,
  siMongodb,
  siMqtt,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOpenrouter,
  siPostgresql,
  siPosthog,
  siPrisma,
  siPython,
  siReact,
  siReactquery,
  siRedis,
  siRust,
  siShadcnui,
  siSolana,
  siSolidity,
  siStripe,
  siTailwindcss,
  siTrpc,
  siTurborepo,
  siTypescript,
  siVercel,
  siWagmi,
} from 'simple-icons';

// A tech is either a Simple Icons glyph, a custom SVG, or (when no logo
// exists) a lettered tile.
export type Tech = {
  name: string;
  icon?: SimpleIcon;
  custom?: React.ReactNode;
};

function AwsLogo() {
  return (
    <svg viewBox="0 0 128 128" aria-hidden>
      <path
        fill="currentColor"
        d="M36.379 53.64c0 1.56.168 2.825.465 3.75.336.926.758 1.938 1.347 3.032.207.336.293.672.293.969 0 .418-.254.84-.8 1.261l-2.653 1.77c-.379.25-.758.379-1.093.379-.422 0-.844-.211-1.266-.59a13.28 13.28 0 0 1-1.516-1.98 34.153 34.153 0 0 1-1.304-2.485c-3.282 3.875-7.41 5.813-12.38 5.813-3.535 0-6.355-1.012-8.421-3.032-2.063-2.023-3.114-4.718-3.114-8.086 0-3.578 1.262-6.484 3.833-8.671 2.566-2.192 5.976-3.286 10.316-3.286 1.43 0 2.902.125 4.46.336 1.56.211 3.161.547 4.845.926v-3.074c0-3.2-.676-5.43-1.98-6.734C26.061 32.633 23.788 32 20.546 32c-1.473 0-2.988.168-4.547.547a33.416 33.416 0 0 0-4.547 1.433c-.676.293-1.18.461-1.473.547-.296.082-.507.125-.675.125-.59 0-.883-.422-.883-1.304v-2.063c0-.676.082-1.18.293-1.476.21-.293.59-.586 1.18-.883 1.472-.758 3.242-1.39 5.304-1.895 2.063-.547 4.254-.8 6.57-.8 5.008 0 8.672 1.136 11.032 3.41 2.316 2.273 3.492 5.726 3.492 10.359v13.64Zm-17.094 6.403c1.387 0 2.82-.254 4.336-.758 1.516-.508 2.863-1.433 4-2.695.672-.8 1.18-1.684 1.43-2.695.254-1.012.422-2.23.422-3.665v-1.765a34.401 34.401 0 0 0-3.871-.719 31.816 31.816 0 0 0-3.961-.25c-2.82 0-4.883.547-6.274 1.684-1.387 1.136-2.062 2.734-2.062 4.84 0 1.98.504 3.453 1.558 4.464 1.012 1.051 2.485 1.559 4.422 1.559Zm33.809 4.547c-.758 0-1.262-.125-1.598-.422-.34-.254-.633-.84-.887-1.64L40.715 29.98c-.25-.843-.38-1.39-.38-1.687 0-.672.337-1.05 1.013-1.05h4.125c.8 0 1.347.124 1.644.421.336.25.59.84.84 1.64l7.074 27.876 6.57-27.875c.208-.84.462-1.39.797-1.64.34-.255.93-.423 1.688-.423h3.367c.8 0 1.348.125 1.684.422.336.25.633.84.8 1.64l6.653 28.212 7.285-28.211c.25-.84.547-1.39.84-1.64.336-.255.887-.423 1.644-.423h3.914c.676 0 1.055.336 1.055 1.051 0 .21-.043.422-.086.676-.043.254-.125.59-.293 1.05L80.801 62.57c-.254.84-.547 1.387-.887 1.64-.336.255-.883.423-1.598.423h-3.62c-.801 0-1.348-.13-1.684-.422-.34-.297-.633-.844-.801-1.684l-6.527-27.16-6.485 27.117c-.21.844-.46 1.391-.8 1.684-.337.297-.926.422-1.684.422Zm54.105 1.137c-2.187 0-4.379-.254-6.484-.758-2.106-.504-3.746-1.055-4.84-1.684-.676-.379-1.137-.8-1.305-1.18a2.919 2.919 0 0 1-.254-1.18v-2.148c0-.882.336-1.304.97-1.304.25 0 .503.043.757.129.25.082.629.25 1.05.418a23.102 23.102 0 0 0 4.634 1.476c1.683.336 3.324.504 5.011.504 2.653 0 4.715-.465 6.145-1.39 1.433-.926 2.191-2.274 2.191-4 0-1.18-.379-2.145-1.136-2.946-.758-.8-2.192-1.516-4.254-2.191l-6.106-1.895c-3.074-.969-5.348-2.398-6.734-4.293-1.39-1.855-2.106-3.918-2.106-6.105 0-1.77.38-3.328 1.137-4.676a10.829 10.829 0 0 1 3.031-3.453c1.262-.965 2.696-1.684 4.38-2.188 1.683-.504 3.452-.715 5.304-.715.926 0 1.894.043 2.82.168.969.125 1.852.293 2.738.461.84.211 1.641.422 2.399.676.758.254 1.348.504 1.77.758.59.336 1.011.672 1.261 1.05.254.34.379.802.379 1.391v1.98c0 .884-.336 1.348-.969 1.348-.336 0-.883-.171-1.597-.507-2.403-1.094-5.098-1.641-8.086-1.641-2.399 0-4.293.379-5.598 1.18-1.309.797-1.98 2.02-1.98 3.746 0 1.18.421 2.191 1.261 2.988.844.8 2.403 1.602 4.633 2.316l5.98 1.895c3.032.969 5.22 2.316 6.524 4.043 1.305 1.727 1.938 3.707 1.938 5.895 0 1.812-.38 3.453-1.094 4.882-.758 1.434-1.77 2.696-3.074 3.707-1.305 1.051-2.864 1.809-4.672 2.36-1.895.586-3.875.883-6.024.883Zm0 0"
      />
      <path
        fill="#f90"
        d="M118 73.348c-4.432.063-9.664 1.052-13.621 3.832-1.223.883-1.012 2.062.336 1.894 4.508-.547 14.44-1.726 16.21.547 1.77 2.23-1.976 11.62-3.663 15.79-.504 1.26.59 1.769 1.726.8 7.41-6.231 9.348-19.242 7.832-21.137-.757-.925-4.388-1.79-8.82-1.726zM1.63 75.859c-.927.116-1.347 1.236-.368 2.121 16.508 14.902 38.359 23.872 62.613 23.872 17.305 0 37.43-5.43 51.281-15.66 2.273-1.688.297-4.254-2.02-3.204-15.534 6.57-32.421 9.77-47.788 9.77-22.778 0-44.8-6.273-62.653-16.633-.39-.231-.755-.304-1.064-.266z"
      />
    </svg>
  );
}

// OpenAI and Codex aren't in Simple Icons; these paths come from
// @lobehub/icons-static-svg (MIT).
function OpenAiLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden>
      <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
    </svg>
  );
}

function CodexLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden>
      <path
        clipRule="evenodd"
        d="M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z"
      />
    </svg>
  );
}

export const tech = {
  typescript: { name: 'TypeScript', icon: siTypescript },
  javascript: { name: 'JavaScript', icon: siJavascript },
  python: { name: 'Python', icon: siPython },
  rust: { name: 'Rust', icon: siRust },
  react: { name: 'React', icon: siReact },
  reactNative: { name: 'React Native', icon: siReact },
  expo: { name: 'Expo', icon: siExpo },
  nextjs: { name: 'Next.js', icon: siNextdotjs },
  tailwind: { name: 'Tailwind CSS', icon: siTailwindcss },
  shadcn: { name: 'shadcn/ui', icon: siShadcnui },
  trpc: { name: 'tRPC', icon: siTrpc },
  tanstackQuery: { name: 'TanStack Query', icon: siReactquery },
  nodejs: { name: 'Node.js', icon: siNodedotjs },
  express: { name: 'Express', icon: siExpress },
  nestjs: { name: 'NestJS', icon: siNestjs },
  fastapi: { name: 'FastAPI', icon: siFastapi },
  bullmq: { name: 'BullMQ' },
  redis: { name: 'Redis', icon: siRedis },
  postgresql: { name: 'PostgreSQL', icon: siPostgresql },
  prisma: { name: 'Prisma', icon: siPrisma },
  drizzle: { name: 'Drizzle', icon: siDrizzle },
  betterAuth: { name: 'Better Auth', icon: siBetterauth },
  stripe: { name: 'Stripe', icon: siStripe },
  mongodb: { name: 'MongoDB', icon: siMongodb },
  mqtt: { name: 'MQTT', icon: siMqtt },
  aiSdk: { name: 'Vercel AI SDK', icon: siVercel },
  claude: { name: 'Claude', icon: siClaude },
  claudeCode: { name: 'Claude Code', icon: siClaude },
  claudeAgentSdk: { name: 'Claude Agent SDK', icon: siClaude },
  chatgpt: { name: 'ChatGPT', custom: <OpenAiLogo /> },
  codex: { name: 'Codex', custom: <CodexLogo /> },
  cursor: { name: 'Cursor', icon: siCursor },
  gemini: { name: 'Gemini', icon: siGooglegemini },
  openrouter: { name: 'OpenRouter', icon: siOpenrouter },
  mcp: { name: 'MCP', icon: siModelcontextprotocol },
  langchain: { name: 'LangChain', icon: siLangchain },
  langgraph: { name: 'LangGraph', icon: siLanggraph },
  mastra: { name: 'Mastra' },
  fal: { name: 'fal' },
  elevenlabs: { name: 'ElevenLabs', icon: siElevenlabs },
  evm: { name: 'EVM', icon: siEthereum },
  solidity: { name: 'Solidity', icon: siSolidity },
  wagmi: { name: 'Wagmi', icon: siWagmi },
  viem: { name: 'Viem' },
  solana: { name: 'Solana', icon: siSolana },
  anchor: { name: 'Anchor' },
  docker: { name: 'Docker', icon: siDocker },
  kubernetes: { name: 'Kubernetes', icon: siKubernetes },
  aws: { name: 'AWS', custom: <AwsLogo /> },
  vercel: { name: 'Vercel', icon: siVercel },
  flyio: { name: 'Fly.io', icon: siFlydotio },
  turborepo: { name: 'Turborepo', icon: siTurborepo },
  cloudflare: { name: 'Cloudflare', icon: siCloudflare },
  cloudflareWorkers: { name: 'Cloudflare Workers', icon: siCloudflareworkers },
  githubActions: { name: 'GitHub Actions', icon: siGithubactions },
  grafana: { name: 'Grafana', icon: siGrafana },
  posthog: { name: 'PostHog', icon: siPosthog },
  meta: { name: 'Meta Marketing API', icon: siMeta },
} satisfies Record<string, Tech>;

export type TechKey = keyof typeof tech;
