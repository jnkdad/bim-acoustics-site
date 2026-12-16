# BIM Acoustics Studio v3.2.2 — Release Notes

Revit 2025, 2026 and 2027 · J. Stevens BIM Acoustics, LLC · December 2026

**v3.2.2** takes the Beta label off Echea, corrects the formulas shown on System Designer's About tab and given by Lucius, and makes the privacy wording clearer. System Designer's calculations are the same as in v3.2.1, so its results do not change. In Echea, Total SPL and D/R maps are corrected (see below). It installs over v3.2.1 or earlier.

## Echea

- **No longer Beta.** The Beta label is gone from Echea and from its wave solver. Echea is for trying and comparing designs inside Revit; its results are predictions, and a final design should be validated in a specialist tool. STI is still marked *provisional* and Listen is still a preview.
- **Total SPL and D/R maps corrected** for loudspeakers in third-octave runs, where Total SPL read 4.8 dB too high. Seat results are unchanged. If you use such a map from an earlier version or an earlier v3.2.2 download, run it again.
- **The Echea button now opens a new window** if the old one was lost.
- **Plans have not changed.** Echea opens with the **Echea** plan, which includes Room Exchange, or with **BIM Acoustics Studio**. The 14-day free trial is still there. AVTools Suite Pro does not include Echea.
- **Tooltips** on the controls you work with. Rest the mouse on one to see what it does.
- **A fuller About page:** how the wave solver, Listen, the automatic EQ and the sound sources work.

## AVTools System Designer

- **Formulas & Design Notes corrected.** The About tab now gives the formulas System Designer really uses. Some of the old text, including the cable loss formula and the octave-band weights for speech intelligibility, did not match the calculation. Only the text was wrong: schedules, coverage, cable losses and room acoustics figures are not affected.

## Lucius

- **Corrected formulas.** Lucius now explains System Designer's calculations with the same corrected formulas. If you copied a formula from an earlier answer, ask again.
- **A new start-up message.** It no longer offers to assign materials.

## Privacy

- **The question about keeping Lucius transcripts is clearer.** It now says that what you type, and project facts in the answers such as room names, are part of a transcript. Transcripts are kept only if you say Yes, and you can change your answer at any time.
- **The Revit model's file name is no longer saved with a transcript.** Earlier versions saved it with the transcripts of users who had said Yes.
- **A link to our privacy policy** is on the About pages of System Designer and Echea: www.bimacoustics.net/privacy.html

## Names and guides

- The add-ins now use the names **BIM Acoustics Studio** and **AVTools System Designer** on screen.
- The System Designer guide, Room Exchange guide, Echea Quick Start and fact sheet for IT administrators are updated and installed in the Docs folder.

## Installing

- **Close Revit first.** No uninstall is needed. Project state, licence activation and settings carry forward.
- **Support:** support@bimacoustics.net

Everything new in v3.2.0 and v3.2.1 is in the v3.2.1 release notes on the download page.
