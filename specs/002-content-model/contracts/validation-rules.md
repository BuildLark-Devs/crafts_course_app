# Contract: the validation rules

**Feature**: 002-content-model

The catalogue SC-001 is measured against. Every row is one rule, one deliberate defect, and the
message it must produce. The invalid fixtures in the test suite are built from this table, so a rule
cannot be dropped without the table and the tests disagreeing.

## Message format

```text
content: <RULE-ID>
  at  <author-facing path>
  why <one sentence naming the items involved>
```

The path is built from identifiers wherever one exists:

```text
at  course "crafts" › unit "sugar-flowers" › lesson "fondant-rose" › step 4
```

## Errors

| Id | Deliberate defect | The message must name |
| --- | --- | --- |
| `R-DUP-ID` | Two lessons share `fondant-rose` | The id and both lessons |
| `R-DANGLING-REF` | A lesson requires material `gum-tragacanth`, undefined | The lesson, the kind and the missing id |
| `R-EMPTY-COURSE` | A course with no units | The course |
| `R-EMPTY-UNIT` | A unit with no lessons | The unit |
| `R-EMPTY-LESSON` | A lesson with no steps | The lesson |
| `R-STEP-ORDER` | Steps numbered 1, 2, 4 | The lesson and the missing position |
| `R-EMPTY-TEXT` | A step with an empty instruction | The lesson and the step position |
| `R-NO-MATERIAL` | A decoration made of nothing | The decoration |
| `R-NO-OCCASION` | A decoration for no occasion | The decoration |
| `R-EDIBLE-FROM-INEDIBLE` | A decoration marked edible using cold porcelain | The decoration and the inedible material |
| `R-SUBSTITUTE-EDIBILITY` | Cold porcelain offered in place of fondant | The lesson, both materials, and which is inedible |
| `R-SUBSTITUTE-SELF` | Fondant offered in place of fondant | The lesson and the material |
| `R-HAZARD-NO-PRECAUTION` | A step declaring `heat` with no precaution | The lesson, the step position and the hazard |
| `R-NONPOSITIVE-QUANTITY` | A quantity of 0 g | The lesson and the material |
| `R-NONPOSITIVE-TIME` | A lesson estimated at 0 minutes | The lesson |
| `R-EMPTY-ASSET` | A template whose asset reference is empty | The template |

## Warnings

| Id | Condition | Why it does not fail |
| --- | --- | --- |
| `W-UNUSED-DEFINITION` | A material, tool or template no lesson requires | A shared catalogue may legitimately run ahead of the lessons that draw on it |
| `W-UNREACHABLE` | A unit or lesson no course includes | An author may draft a unit before wiring it in |

## What the type system prevents instead

These never reach the validator in typed content, and have no row above:

- A material or decoration with no edibility declaration: a required field.
- A step with a hazard and no precaution in typed content: a discriminated union. The rule is still
  listed under errors as the backstop described in the data model.
- A difficulty, hazard or unit of measure outside its closed set.
