"use client";

import { motion } from "framer-motion";

const integrations = [
  { category: "Cloud", tools: ["AWS", "Azure", "Google Cloud"] },
  { category: "IaC", tools: ["Terraform", "Pulumi", "OpenTofu", "CloudFormation"] },
  { category: "Source Control", tools: ["GitHub", "GitLab", "Azure DevOps", "Bitbucket"] },
  { category: "Collaboration", tools: ["Jira", "Slack", "Teams", "Notion"] },
  { category: "Orchestration", tools: ["Kubernetes", "Helm", "Ansible", "Chef"] },
];

export function UbiquitousTooling() {
  return (
    <div className="flex flex-col h-full w-full px-4 md:px-12 lg:px-20 py-8 md:py-16">
      <motion.div
        className="flex-shrink-0 mb-6 md:mb-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-muted-foreground uppercase text-xs tracking-wider mb-2">
          The Platform
        </p>
        <h2 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-foreground leading-tight">
          Ubiquitous Tooling
        </h2>
        <p className="mt-3 text-base md:text-lg text-muted-foreground max-w-3xl">
          Your tools. Your models. Your way.
        </p>
      </motion.div>

      <div className="flex-1 flex flex-col md:flex-row items-center gap-8 md:gap-16">
        {/* Left: three value props */}
        <motion.div
          className="flex-1 space-y-5"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="p-4 md:p-5 rounded-lg bg-card">
            <p className="text-foreground font-semibold text-base md:text-lg">Pre-built integrations</p>
            <p className="text-sm text-muted-foreground mt-1">Cloud, IaC, CI/CD, and collaboration tools. Ready out of the box.</p>
          </div>

          <div className="p-4 md:p-5 rounded-lg bg-foreground text-background">
            <p className="font-semibold text-base md:text-lg">Bring your own tools</p>
            <p className="text-sm mt-1 opacity-80">Connect custom MCP servers for internal APIs, proprietary systems, and custom workflows.</p>
          </div>

          <div className="p-4 md:p-5 rounded-lg bg-card">
            <p className="text-foreground font-semibold text-base md:text-lg">Bring your own models</p>
            <p className="text-sm text-muted-foreground mt-1">Your contractual agreements. Your data policies. No vendor lock-in on the intelligence layer.</p>
          </div>
        </motion.div>

        {/* Right: integration grid */}
        <motion.div
          className="flex-1 w-full"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="space-y-4">
            {integrations.map((cat, index) => (
              <motion.div
                key={cat.category}
                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.08 }}
              >
                <span className="text-xs text-muted-foreground uppercase tracking-wider w-28 flex-shrink-0">
                  {cat.category}
                </span>
                <div className="flex flex-wrap gap-2">
                  {cat.tools.map((tool) => (
                    <span key={tool} className="px-3 py-1.5 rounded-md bg-card text-foreground text-sm">
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
            <motion.div
              className="flex items-center gap-2 pt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.9 }}
            >
              <span className="text-xs text-muted-foreground uppercase tracking-wider w-28 flex-shrink-0">
                Yours
              </span>
              <span className="px-3 py-1.5 rounded-md border border-dashed border-muted-foreground/30 text-muted-foreground text-sm">
                + Bring your own via MCP
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
