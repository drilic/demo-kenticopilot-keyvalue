# demo-kenticopilot-keyvalue

A demonstration project showcasing a dynamically generated **Pricing Widget with custom Key/Value form control**, built using:

- Claude Code (YOLO mode)
- Kentico MCPs
- KentiCopilot tooling
- React-based UI Form Components

This repository serves as a proof-of-concept for agent-assisted widget generation in **Xperience by Kentico**.

## Requirements
* This demo was built and tested with **Xperience by Kentico 31.1.2**.


## The Prompt Used

The initial prompt:

> "With all the Kentico knowledge you possess, create a complex pricing widget that includes a custom form control for key/value property with a clean UI, allowing content editors to manage it dynamically. The widget should include a title, text, background color, and a page URL selector. It will be used for a pricing table where the key/value pairs are rendered as a table. It should be possible to add this widget to a landing page."

No custom design or structural guidance was provided during the first run.

## Instructions

This repository contains only the **modified files generated or adjusted by the agent**.

- `appsettings.json` includes only the relevant changes (not the full file).
- `TestingCopilot.csproj` contains only the modified sections (not the complete file).

Make sure to integrate these changes into your existing Xperience project.

## Client Build Steps

Before running the project, you must build the React components.

Navigate to the `Client` folder and run:

```bash
npm install
npm run build
```

## Disclaimer

This repository is a **demo / proof-of-concept**.

It is not production-hardened and exists to showcase the capabilities of agent-assisted development with KentiCopilot.
