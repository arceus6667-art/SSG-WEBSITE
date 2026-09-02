# Skillset Go EduTech - Development Rules & Guidelines

You are working on an existing production web application called **Skillset Go EduTech**.

DO NOT rebuild the application from scratch.

## Core Rules & Architecture Standards:
1. **Inspect Repository Structure**: Inspect the entire existing repository structure before making changes.
2. **Identify Stack**: Respect the current frontend framework (React + Vite + TypeScript + Tailwind CSS), routing, components, styling system, authentication implementation, Supabase configuration, database access layer, environment variables, and existing API/server logic.
3. **Identify Working Features**: Understand which features already work.
4. **Preserve Functionality**: Preserve all existing working functionality unless a change is explicitly required.
5. **Reuse Existing Assets**: Reuse existing components, utilities, database functions, design tokens, and styles wherever possible.
6. **No Unsolicited Frameworks**: Do not introduce a new framework when the current framework can solve the problem.
7. **Retain Supabase**: Do not replace Supabase.
8. **Deployment Compatibility**: Do not break Vercel / Cloud Run deployment compatibility.
9. **Responsive Design**: Keep the UI responsive for desktop, tablet, and mobile.
10. **Production Quality**: Use production-quality code with proper error handling, loading states, empty states, validation, accessibility, and security.
11. **Secret Safety**: Never expose Supabase service-role keys or other secrets to the browser.
12. **Server-Level Authorization**: Enforce authorization at the database/server level, not only through frontend checks.
13. **Verification**: After every implementation, run/build/test the project and fix errors before finishing.
14. **No Placeholders**: Do not leave TODO placeholders for core functionality.
15. **SQL Migrations**: When a feature requires a database change, create the required SQL migration/schema changes and explain exactly what needs to be executed.
16. **Backward Compatibility**: Maintain backward compatibility with existing student/application data.
17. **Prioritize Reliability**: Prioritize reliability and functionality over unnecessary animations or visual effects.
18. **No Fake Data**: Do not create fake data in production tables.
19. **Data Safety**: Never silently delete existing data.
20. **Detailed Summary**: At the end, provide a concise summary of files changed, database changes, environment variables required, and tests performed.
