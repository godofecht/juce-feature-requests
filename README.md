# JUCE forum feature requests

609 topics from the [Feature Requests category](https://forum.juce.com/c/feature-requests/29) of the JUCE forum, in one CSV. Collected on 30 December 2026.

This is an independent dataset. It has no connection to the JUCE team or Raw Material Software Limited.

Browse it at https://godofecht.github.io/juce-feature-requests/

## Files

`juce-feature-requests.csv` has one row per topic.

| Column | Meaning |
|---|---|
| Request | Topic title, as posted |
| Verdict | Makes sense, Debatable, Weak case or Not a request |
| Score | 1 to 10. Makes sense is 7 to 10, Debatable 4 to 6, Weak case 1 to 3. Not a request is 0. |
| Why | Technical reason for the verdict |
| How the thread went | Summary of the discussion |
| Outcome | Shipped, Promised, Declined, Workaround given, Discussed only, Already existed or No staff reply |
| Votes | Likes on the first post, which is how the category counts votes |
| Replies, Staff replies, Days to staff reply | Reply counts, and the wait for the first staff reply |
| Area | Part of JUCE the request concerns |
| What was asked | The request in one sentence |
| Posted, Last post, Views | Topic dates and view count on the collection date |
| Link | The original topic |
| Collected | Collection date |
| Verdict and summary by | Who wrote the judgement and summary columns |

The JUCE today, kunitoki, godofecht and sletz columns say whether that developer's projects provide the request: Full, Partial or empty. Other developers lists everyone else whose public projects do.

`support.csv` has one row per match.

| Column | Meaning |
|---|---|
| Link | The forum topic |
| Maker, Project | Who and what provides it |
| Level | Full or Partial |
| Origin | Own work, or Inherited from JUCE. Inherited matches are left out of the totals. |
| Note | What it provides, and what is missing when partial |
| Evidence | Public source or Private source |
| Citation | The line of code at a fixed commit. For private source, the project page. |

`projects.csv` has one row per project checked: maker, repository, the commit we read, and how many requests it covers.

`developers.csv` has one row per person: requests opened, votes on them, staff replies, pull requests sent to JUCE and what became of them, and how many requests their own projects cover. It holds counts only.

## Who provides them now

<!-- totals -->
| Checked | Projects | In full | In part | Total |
|---|---|---|---|---|
| JUCE today | JUCE | 78 | 51 | 129 |
| kunitoki | YUP, straw | 90 | 33 | 123 |
| eyalamir | eacp, MakeASound, juce-eacp, JUCECmakeRepoPrototype, ScopedMemoryAllocations | 24 | 19 | 43 |
| RolandMR | Gin, reFX JUCE fork | 17 | 22 | 39 |
| godofecht | schmoothie (JUCE fork), danzig | 19 | 18 | 37 |
| Tracktion | tracktion_engine, choc, pluginval, rtcheck | 10 | 13 | 23 |
| ImJimmi | JIVE, JUMP, create-juce-app, JuceTidy | 6 | 16 | 22 |
| daniel | foleys_gui_magic, foleys_video_engine, ffGuiAttachments, ffEncryption | 1 | 15 | 16 |
| Chowdhury DSP | chowdsp_utils | 5 | 11 | 16 |
| jrlanglois | squarepine_core, squarepine_images, squarepine_javascript | 4 | 11 | 15 |
| sudara | melatonin_blur, melatonin_perfetto, melatonin_hsluv, melatonin_parameters, cmake-includes | 1 | 7 | 8 |
| PluginPenguin | Resvg4JUCE, PluginBase, OpenGLRealtimeVisualization4JUCE, RealtimeSafetyCheckHelpers | 0 | 8 | 8 |
| bgporter | friz (animator), cello | 0 | 8 | 8 |
| yairadix | Sound Radix JUCE fork, juce-webgpu | 3 | 3 | 6 |
| sletz | Faust, Faust libraries | 2 | 3 | 5 |
| McMartin | FRUT | 0 | 3 | 3 |
| free-audio | clap-juce-extensions | 0 | 2 | 2 |
| Lobith Audio | JUCE_SoundTouch | 0 | 1 | 1 |
| Mrugalla | GIFLoad, JIF | 0 | 1 | 1 |
| matkatmusic | MatkatUtilities | 0 | 1 | 1 |
| chkn | ckjucetools | 0 | 1 | 1 |
| parawave | vulkan-cpp-library | 0 | 1 | 1 |
| ttg | JUX | 0 | 1 | 1 |

Developers outside the JUCE team cover 234 requests between them, and 183 of those had no match in JUCE 9.0.7. For 297 requests we found nothing.

Also checked, with no match: MarcelH, benvining.
<!-- /totals -->

One request can appear in several rows. YUP, Faust, danzig, eacp and MakeASound are separate frameworks. They cover a request for people who build with them, and JUCE code would need porting. schmoothie is a private JUCE fork by the publisher of this dataset. Several totals rest on a company's public JUCE fork, which has more than one contributor.

The page lists [what may be wrong](https://godofecht.github.io/juce-feature-requests/#about-h). In short: AI models made the matches from reading source, nothing was built or run, no person has checked every row, and readers cannot check the schmoothie matches.

## Who is pushing for features

<!-- people -->
23 developers opened 314 of the 609 requests. They also sent JUCE 77 pull requests. The team adopted 16 and made its own version of 11. 24 are still open.
<!-- /people -->

`developers.csv` lists people outside the JUCE team who opened nine or more requests, whose requests drew 50 or more votes, or whose public projects we checked. The publisher of this dataset is left out. Forum names were matched to GitHub accounts from public profiles and from people linking their own code. Where there was no clear match, the pull request columns are empty.

JUCE closes nearly all pull requests without a GitHub merge. Adopted means a team comment says the change went in, or the code was found in JUCE. Those counts may be low.

## How to read it

AI models wrote the Verdict, Score, Why, How the thread went, Outcome, Area and What was asked columns. They can be wrong. Read the linked topic before relying on a row.

A verdict judges the request as an engineering idea for a C++ audio framework. It says nothing about the person who posted it. Weak case means the models found a technical problem, a high cost to existing users, a poor fit with the framework, or an existing way to do it.

Staff replies are counted from forum accounts identified as JUCE staff. Some former staff carry no staff flag today, so a few counts may be low.

## Sources and rights

Topic titles belong to their authors. Full posts are left out. Names appear in `developers.csv`, and as makers in the other files. Each row links to the original topic.

## Licence

The data and text are under [CC BY 4.0](LICENSE). Credit "godofecht, JUCE forum feature requests" with a link to this repository. The page code (`index.html`, `style.css` and `js/`) is under the [MIT licence](LICENSE-CODE). Neither licence covers the topic titles.

## Corrections

Open an issue with the topic link to correct a row, or to ask for a row or your name to be removed.
