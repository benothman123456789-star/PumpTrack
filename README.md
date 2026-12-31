# PumpTrack

A free, personal weight-lifting tracker for the iPhone. No account, no server, no tracking: your workouts and photos are stored only on your device. It comes with 422 exercises, each with its own moving drawing.

Created by **Youssef BEN OTHMAN**.

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `pictures.json` | The exercise drawings (6.5 MB, about 2.3 MB to download) |
| `sw.js` | Lets the app open without a connection |

Keep the three files next to each other.

Needs iOS 15.4 or later.

## Add it to your iPhone

1. Open the address in **Safari**.
2. Tap **Share**, then **Add to Home Screen**. If iOS offers **Open as Web App**, leave it on.
3. Open PumpTrack from the home screen **once while online** and wait until the drawings appear in the Exercises tab. After that everything works without signal.

**Install first, then log.** iOS keeps Safari and the installed app separate, so anything entered in Safari does not appear in the installed app. If you already did that, export in Safari and import in the app.

## Features

- **Targets.** Give an exercise a number of sets, a rep range and a weight step, for example 3 × 8–12 and 2.5 kg. Set it in a workout day, on the exercise page, or during a workout with the three dots next to the exercise.
- **Swap and reorder.** During a workout, tap the three dots next to an exercise. A swap is only for that day, and sets you already ticked stay.
- **Finish screen.** Time, sets, weight lifted and best sets next to last time, with an image to share. Open it later from any workout in the calendar.
- **Muscles worked.** A front and back view in Evolution. Tap a muscle to see which exercises its sets came from.
- **Stuck lifts.** The Train tab points out exercises without progress and can plan a lighter session.
- **Progress photos.** Open them from Profile, choose how often to take one, and add a repeating reminder to your own calendar.

## Back up your data

**Profile > Export all data** creates one JSON file with everything, photos included. Progress photos are in there too, readable by anyone who has the file, so keep it somewhere private. Save it to Files or iCloud Drive, about once a month and before changing phones.

**Import a backup** replaces everything on the device with the contents of the file. It does not merge. A damaged file is refused and changes nothing.

You lose your data if you remove the app from the home screen, clear website data, or move the app to another address. Export first.

## How it counts

- Only **ticked** sets are saved. Numbers filled in from last time do not count until you tick them.
- The label above the weight field says what to enter: **per dumbbell** (one of the pair), **one dumbbell** (held in both hands), **per hand** or **per leg** (one side), **bodyweight** (only the weight you add), or **assistance** (the help from the machine). You can change it for any exercise with **Edit > The weight you enter is**.
- **Estimated 1RM** = weight × (1 + reps / 30). A single rep counts as the weight itself.
- **Volume** = weight × reps, added up over ticked sets. Per dumbbell, per hand and per leg count twice: two 30 kg dumbbells for 10 reps are 600 kg, like a 60 kg bar.
- **Dips, pull-ups, chin-ups and handstand push-ups** add your body weight to the volume, and assisted ones add your body weight minus the help. Both use the latest weigh-in in Profile up to that date, or your first one for earlier workouts. Other bodyweight exercises, such as push-ups, count only added weight.
- **Drop sets** count as one set, and all their parts count in the volume. During a workout, tap the three dots next to a set, then **Make drop set**.
- **Muscle balance** counts each ticked set once, for the exercise's main muscle.
- Holds such as planks are logged in seconds, cardio in km and minutes. You can choose this for your own exercises too.
- **Personal record**: a set that beats your best estimated 1RM from earlier workouts, or your most reps when no weight is logged. For assisted exercises, only more reps count, and not with more help than in your best set. The first workout of an exercise only sets the starting point.
- **Targets**: work sets are your heaviest set and every set after it. Lighter sets before it are warm-ups and are left alone. Until every work set reaches the top of the range, the app fills in one more rep per set. After that it adds the weight step and starts again at the bottom of the range. Assisted exercises take help away instead. The numbers filled in are a goal: change them to what you really did before you tick.
- **Stuck** means at least 4 more workouts over at least 4 weeks without a heavier weight, a better estimated 1RM or more reps. A break of more than 4 weeks or a lighter session starts the count again.
- **A lighter session** takes off about 10%, once.
- **Muscles worked** counts a whole set for the main muscle and half a set for helping muscles. Cardio and stretching do not count.
- **Workout time** runs from the start to the last ticked set.
- **Photo dates** are fixed steps from the date you choose, so they keep matching your calendar after a late photo. Up to 3 days early counts.
- **Rest timer**: off until you turn it on in Profile. It can only beep while the app is open on the screen.
- Weeks start on Monday.
- Weights are stored in kg, so switching between kg and lb never changes your history.
- Deleting an exercise keeps it in past workouts. Create it again with the same name to continue its history.



## Drawings: credits and licence

- 302 exercises: [Workout Guide](https://github.com/bryllim/workout-guide) by Bryl Lim, partly based on [Everkinetic](https://github.com/everkinetic/data). Changes: curves converted to straight segments, simplified and cropped.
- 120 exercises, including the lever, pendulum and V-squat machines: drawn for PumpTrack.

Everything in `pictures.json` is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
