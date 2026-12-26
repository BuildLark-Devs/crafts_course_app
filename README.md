# Crafts Course App

An interactive course for handmade decorations in fondant and cold porcelain
(*porcelanicrón*), for any occasion.

## Problem

Craft tutorials are scattered across videos that cannot be searched, paused by step, or
followed in the maker's own language. Course content is usually welded to the application
that displays it, so adding a new craft means rebuilding the app.

## Solution

A craft-agnostic course engine. Lessons, materials and practice steps are typed data that
implement shared contracts; the engine knows about teaching, not about fondant. Adding a new
craft means adding a content module, not editing the engine.

## Key features

- Structured lessons with materials, step-by-step guidance and downloadable material
- Interactivity with saved learner progress, no account required
- AI reference gallery for decoration ideas, built on the Higgsfield API
- Bilingual interface, English and Spanish, selectable at runtime
- Tech stack: Next.js · TypeScript · Firebase

## Architecture

**ui -> engine -> core <- content.** Dependencies flow one way; the engine knows no specific
craft.

## Governance

This project is spec-driven. Every change starts as a specification, is implemented on its own
branch, and is delivered as a single pull request reviewed before the next spec begins. The
rules that govern the codebase live in
[.specify/memory/constitution.md](.specify/memory/constitution.md) and take precedence over
convention and tooling defaults.

The planned specifications and the order they will be built in live in
[docs/ROADMAP.md](docs/ROADMAP.md).

## Status

Early development. No application code yet: the repository currently holds the constitution,
the Spec Kit configuration, and a standalone prototype of the Higgsfield image generator and
gallery viewer that predates the constitution and will be ported into the app.

## Local setup

See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) once the application scaffold lands.
