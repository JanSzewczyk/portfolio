<!-- sdd:spec-verifier · run 1 · 2026-12-28 · 0fa3829 -->
{
  "satisfied": true,
  "ac": [
    {"id": "AC1", "status": "met", "evidence": "lib/scroll-to-section.test.ts:51 (reduced motion on -> behavior \"auto\"; no CSS scroll-behavior found in app or design-system CSS); call sites with no override: components/layout/navigation.tsx:36, components/layout/navigation.tsx:76, components/sections/scroll-button.tsx:13 (hero buttons and Back to top)"},
    {"id": "AC2", "status": "met", "evidence": "lib/scroll-to-section.test.ts:60 (reduced motion off -> behavior \"smooth\"); same call sites as AC1"},
    {"id": "AC3", "status": "met", "evidence": "components/layout/footer.stories.tsx:116 (label and up arrow), components/layout/footer.stories.tsx:124 (activation moves to hero); components/layout/footer.tsx:44"},
    {"id": "AC4", "status": "met", "evidence": "tests/e2e/accessibility-navigation.e2e.ts:163; components/layout/skip-link.tsx:34; app/(app)/page.tsx:50"},
    {"id": "AC5", "status": "met", "evidence": "tests/e2e/accessibility-navigation.e2e.ts:177; app/(app)/page.tsx:52"},
    {"id": "AC6", "status": "met", "evidence": "tests/e2e/accessibility-navigation.e2e.ts:360 (all 7 sections), tests/e2e/accessibility-navigation.e2e.ts:241 (main); section offset tests in components/sections/**/*.stories.tsx, hero at components/sections/hero-section.stories.tsx:257"},
    {"id": "AC7", "status": "met", "evidence": "README.md:267 (reduced-motion scrolling, Back to top, Skip to content)"}
  ],
  "non_goal_violations": [],
  "out_of_scope": [
    {"file": "components/layout/footer.tsx", "summary": "Lines 23 and 42: existing footer text classes changed to text-mute; no AC covers it"},
    {"file": "specs/capabilities.yml", "summary": "Line 13 onward: comment spacing reformatted only (commit d731756)"},
    {"file": "specs/constitution.md", "summary": "Lines 45-47: e2e column added and test:e2e bullet removed (commits 26ed292, 0fa3829)"},
    {"file": "lib/scroll-to-section.ts", "summary": "Line 24: unrelated JSDoc example fix (trivial)"}
  ],
  "drift": [
    {"layer": "tasks→code", "detail": "specs/capabilities.yml:13 and specs/constitution.md:45 are changed but are in no task's files"},
    {"layer": "tasks→code", "detail": "components/layout/footer.tsx:46: focus border/ring colour override on Back to top is in neither plan.md nor T2's scope"},
    {"layer": "plan→tasks", "detail": "specs/accessible-page-navigation/tasks.md:71: T4 lists the about, skills, projects, experience, education and contact stories files, which the plan's file list (specs/accessible-page-navigation/plan.md:29-35) does not name"}
  ],
  "tasks": [
    {"id": "T1", "status": "complete", "unmet_ac": []},
    {"id": "T2", "status": "complete", "unmet_ac": []},
    {"id": "T3", "status": "complete", "unmet_ac": []},
    {"id": "T4", "status": "complete", "unmet_ac": []},
    {"id": "T5", "status": "complete", "unmet_ac": []}
  ]
}
