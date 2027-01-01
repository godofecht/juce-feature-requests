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

The last four columns, JUCE today, kunitoki, godofecht and sletz, say whether that developer's projects provide the request: Full, Partial or empty.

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

## Who provides them now

| Checked | In full | In part | Total |
|---|---|---|---|
| JUCE 9.0.7 | 78 | 51 | 129 |
| kunitoki (YUP, popsicle, straw, jottie, LuaBridge3, juced) | 90 | 33 | 123 |
| godofecht (schmoothie, danzig, zaza, JuceWebViewExample, faust-orbit-ui-juce-native) | 19 | 18 | 37 |
| sletz (Faust, Faust libraries, faust-ceezy) | 2 | 3 | 5 |

One request can appear in several rows. The three developers together cover 152 requests, and 117 of those had no match in JUCE 9.0.7. For 363 requests we found nothing in any project.

YUP, Faust and danzig are separate frameworks. They cover a request for people who build with them, and JUCE code would need porting. schmoothie is a private JUCE fork by the publisher of this dataset.

The page lists the commits and [what may be wrong](https://godofecht.github.io/juce-feature-requests/#about-h). In short: AI models made the matches from reading source, nothing was built or run, no person has checked every row, and readers cannot check the schmoothie matches.

## Who is pushing for features

`developers.csv` lists people outside the JUCE team who opened nine or more requests, or whose requests drew 50 or more votes. It holds counts only: requests opened, votes on them, how many had a staff reply, how many are in JUCE 9.0.7, how many are available now in JUCE or a project above, and how many other requests they joined. Each row links to the forum.

## How to read it

AI models wrote the Verdict, Score, Why, How the thread went, Outcome, Area and What was asked columns. They can be wrong. Read the linked topic before relying on a row.

A verdict judges the request as an engineering idea for a C++ audio framework. It says nothing about the person who posted it. Weak case means the models found a technical problem, a high cost to existing users, a poor fit with the framework, or an existing way to do it.

Staff replies are counted from forum accounts identified as JUCE staff. Some former staff carry no staff flag today, so a few counts may be low.

## Sources and rights

Topic titles belong to their authors. Full posts are left out. Usernames appear only in `developers.csv`. Each row links to the original topic.

## Licence

The data and text are under [CC BY 4.0](LICENSE). Credit "godofecht, JUCE forum feature requests" with a link to this repository. The page code (`index.html`, `style.css` and `js/`) is under the [MIT licence](LICENSE-CODE). Neither licence covers the topic titles.

## Corrections

Open an issue with the topic link to correct a row, or to ask for a row or your name to be removed.
