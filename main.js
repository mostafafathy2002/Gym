/* ==========================================================================
   GoTo Gym: exercise library, muscle picker, equipment dialog, tour form
   ========================================================================== */

(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     Exercise library. Every video ID below was loaded through the YouTube
     player and confirmed embeddable before it went into this file. Titles
     and channels are the ones YouTube returns for each ID.
     --------------------------------------------------------------------- */
  var LIBRARY = {
    arms: {
      label: "Arms",
      exercises: [
        {
          name: "Standing barbell curl",
          sets: "3 sets",
          reps: "8 to 12 reps",
          level: "Beginner",
          cue: "Elbows pinned to your ribs, no swing from the hips. Stop the set when the bar starts drifting forward instead of up.",
          id: "ajXnfC6FaU0",
          title: "How To Do Standing Barbell Bicep Curls | Exercise Demonstration Video and Guide",
          channel: "Live Lean TV Daily Exercises"
        },
        {
          name: "Triceps rope pushdown",
          sets: "3 sets",
          reps: "10 to 15 reps",
          level: "Beginner",
          cue: "Elbows stay still and tucked. Push the rope apart at the bottom and let the triceps finish the rep, not the shoulders.",
          id: "qHDrQglWgS4",
          title: "How to Perform Cable Rope Pushdown | Triceps Exercise Tutorial",
          channel: "Buff Dudes Workouts"
        },
        {
          name: "Dumbbell hammer curl",
          sets: "3 sets",
          reps: "10 to 12 reps",
          level: "Beginner",
          cue: "Neutral grip the whole way up. Slow on the way down, because that is the half of the rep most people skip.",
          id: "zC3nLlEvin4",
          title: "How To: Dumbbell Hammer Curl",
          channel: "ScottHermanFitness"
        }
      ]
    },
    shoulders: {
      label: "Shoulders",
      exercises: [
        {
          name: "Standing overhead press",
          sets: "4 sets",
          reps: "5 to 8 reps",
          level: "Intermediate",
          cue: "Squeeze glutes and abs before the first rep so the bar goes up instead of your ribs going back.",
          id: "F3QY5vMz_6I",
          title: "How to Perform Overhead Press - Proper Technique & Form",
          channel: "Buff Dudes"
        },
        {
          name: "Dumbbell lateral raise",
          sets: "3 sets",
          reps: "12 to 15 reps",
          level: "Beginner",
          cue: "Lead with the elbow, stop at shoulder height, and use a weight you can hold at the top for a second.",
          id: "pg3hz43P09w",
          title: "Dumbbell Lateral Raise",
          channel: "Renaissance Periodization"
        },
        {
          name: "Cable face pull",
          sets: "3 sets",
          reps: "15 to 20 reps",
          level: "Beginner",
          cue: "Pull the rope to your forehead with thumbs pointing back. This is the one that keeps your shoulders happy when you press a lot.",
          id: "0Po47vvj9g4",
          title: "How To Do Cable Face Pulls",
          channel: "PureGym"
        }
      ]
    },
    legs: {
      label: "Legs",
      exercises: [
        {
          name: "Barbell back squat",
          sets: "4 sets",
          reps: "5 to 8 reps",
          level: "Intermediate",
          cue: "Brace, sit between your hips, and keep the bar over the middle of your foot for the whole rep.",
          id: "rrJIyZGlK8c",
          title: "How To Do A Barbell Back Squat",
          channel: "PureGym"
        },
        {
          name: "Romanian deadlift",
          sets: "3 sets",
          reps: "8 to 10 reps",
          level: "Intermediate",
          cue: "Push the hips back with soft knees and stop when the hamstrings run out of stretch. The bar stays close to the legs.",
          id: "_oyxCn2iSjU",
          title: "HOW TO DO ROMANIAN DEADLIFTS (RDLs): Build Beefy Hamstrings With Perfect Technique",
          channel: "Jeff Nippard"
        },
        {
          name: "Leg press",
          sets: "3 sets",
          reps: "10 to 15 reps",
          level: "Beginner",
          cue: "Feet mid platform for quads, higher for glutes and hamstrings. Never let the lower back round off the pad.",
          id: "obqVU1u3Bfk",
          title: "Leg Press Tutorial (The RIGHT Way)",
          channel: "Casey Kelly"
        }
      ]
    },
    chest: {
      label: "Chest",
      exercises: [
        {
          name: "Barbell bench press",
          sets: "4 sets",
          reps: "5 to 8 reps",
          level: "Intermediate",
          cue: "Shoulder blades pinned down and back, bar to the lower chest, elbows at about 45 degrees rather than flared out.",
          id: "vcBig73ojpE",
          title: "How To Get A Huge Bench Press with Perfect Technique",
          channel: "Jeff Nippard"
        },
        {
          name: "Incline dumbbell press",
          sets: "3 sets",
          reps: "8 to 12 reps",
          level: "Beginner",
          cue: "Bench at 30 degrees, not 45. Press up and slightly in, and stop just short of locking out to keep the chest loaded.",
          id: "IyjIiR9-kBk",
          title: "How To: Incline Dumbbell Chest Press Exercise Tutorial",
          channel: "Buff Dudes Workouts"
        },
        {
          name: "Cable chest fly",
          sets: "3 sets",
          reps: "12 to 15 reps",
          level: "Beginner",
          cue: "Slight forward lean, a small bend in the elbows, and bring your hands together without turning it into a press.",
          id: "wDJozUD0bnQ",
          title: "How to PROPERLY Cable Chest Fly (FIX YOUR FORM NOW)",
          channel: "Colossus Fitness"
        }
      ]
    },
    back: {
      label: "Back",
      exercises: [
        {
          name: "Deadlift",
          sets: "3 sets",
          reps: "3 to 5 reps",
          level: "Advanced",
          cue: "Bar over mid foot, take the slack out of the bar, then push the floor away. If your back rounds, the weight is too heavy.",
          id: "ZaTM37cfiDs",
          title: "How To Deadlift With Perfect Technique (Step By Step)",
          channel: "Jeff Nippard"
        },
        {
          name: "Lat pulldown",
          sets: "3 sets",
          reps: "8 to 12 reps",
          level: "Beginner",
          cue: "Start by pulling your shoulders down, then drive the elbows to your ribs. Do not lean back to move the weight.",
          id: "CAwf7n6Luuc",
          title: "How To: Lat Pulldown | 3 GOLDEN RULES",
          channel: "ScottHermanFitness"
        },
        {
          name: "Seated cable row",
          sets: "3 sets",
          reps: "10 to 12 reps",
          level: "Beginner",
          cue: "Chest up, pull to the belly button, and let the shoulder blades travel forward at the end of the rep.",
          id: "xQNrFHEMhI4",
          title: "Seated Cable Row | Exercise Guide",
          channel: "Bodybuilding.com"
        }
      ]
    },
    abs: {
      label: "Abs",
      exercises: [
        {
          name: "Plank",
          sets: "3 sets",
          reps: "30 to 45 seconds",
          level: "Beginner",
          cue: "Ribs down, glutes on, and breathe. If your hips drop, stop the set early rather than holding a bad position.",
          id: "mwlp75MS6Rg",
          title: "How to do a Plank | Proper Form & Technique | NASM",
          channel: "National Academy of Sports Medicine (NASM)"
        },
        {
          name: "Hanging leg raise",
          sets: "3 sets",
          reps: "8 to 12 reps",
          level: "Intermediate",
          cue: "Curl the pelvis as the legs come up, so the abs do the work instead of the hip flexors. Start with bent knees.",
          id: "Pr1ieGZ5atk",
          title: "Hanging Leg Raise | HOW-TO",
          channel: "ATHLEAN-X"
        },
        {
          name: "Cable crunch",
          sets: "3 sets",
          reps: "12 to 15 reps",
          level: "Intermediate",
          cue: "Hips fixed, elbows to your knees. The movement is a slow curl of the spine, not a bow from the waist.",
          id: "36HK6uPM_PQ",
          title: "Want Better Abs? Learn How to Cable Crunch Properly by Dr. Jim Stoppani",
          channel: "Jim Stoppani, PhD"
        }
      ]
    }
  };

  var PROGRAMMES = {
    "fat-loss": {
      label: "Fat loss",
      muscles: ["legs", "back", "abs"]
    },
    "muscle": {
      label: "Muscle building",
      muscles: ["chest", "back", "arms"]
    }
  };

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.muscle-picker [role="tab"]'));
  var panel = document.getElementById("exercise-panel");
  var note = document.getElementById("picker-note");
  var trainingSection = document.getElementById("training");

  /* ---------------------------------------------------------------------
     Exercise cards
     --------------------------------------------------------------------- */

  function buildVideo(exercise) {
    var frame = document.createElement("div");
    frame.className = "exercise-video";

    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + exercise.id + "?rel=0";
    iframe.title = exercise.name + " technique video";
    iframe.loading = "lazy";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allow = "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.setAttribute("allowfullscreen", "");

    frame.appendChild(iframe);
    return frame;
  }

  function buildCard(exercise, index) {
    var card = document.createElement("article");
    card.className = "exercise-card";

    card.appendChild(buildVideo(exercise));

    var body = document.createElement("div");
    body.className = "exercise-body";

    var heading = document.createElement("h3");
    heading.textContent = exercise.name;
    body.appendChild(heading);

    var meta = document.createElement("p");
    meta.className = "exercise-meta";
    [exercise.sets, exercise.reps, exercise.level].forEach(function (value) {
      var chip = document.createElement("span");
      chip.textContent = value;
      meta.appendChild(chip);
    });
    body.appendChild(meta);

    var cue = document.createElement("p");
    cue.textContent = exercise.cue;
    body.appendChild(cue);

    var credit = document.createElement("p");
    credit.className = "video-credit";
    credit.appendChild(document.createTextNode("Video: "));
    var link = document.createElement("a");
    link.href = "https://www.youtube.com/watch?v=" + exercise.id;
    link.rel = "noopener";
    link.textContent = exercise.title + " (" + exercise.channel + ")";
    credit.appendChild(link);
    body.appendChild(credit);

    card.appendChild(body);
    card.setAttribute("data-index", String(index));
    return card;
  }

  function renderGroup(key, recommended) {
    var group = LIBRARY[key];
    if (!group || !panel) {
      return;
    }

    panel.textContent = "";
    group.exercises.forEach(function (exercise, index) {
      panel.appendChild(buildCard(exercise, index));
    });

    panel.setAttribute("aria-labelledby", "tab-" + key);

    if (note) {
      note.textContent = "";
      if (recommended && recommended.length) {
        var programme = PROGRAMMES[recommended[0]];
        var rest = programme.muscles.filter(function (muscle) {
          return muscle !== key;
        });

        var line = document.createElement("span");
        line.textContent =
          "Showing " + group.label.toLowerCase() + " from the " + programme.label.toLowerCase() +
          " programme. It also uses:";
        note.appendChild(line);

        rest.forEach(function (muscle) {
          var button = document.createElement("button");
          button.type = "button";
          button.textContent = LIBRARY[muscle].label;
          button.addEventListener("click", function () {
            selectMuscle(muscle, recommended, false);
          });
          note.appendChild(button);
        });
        note.hidden = false;
      } else {
        note.hidden = true;
      }
    }
  }

  function selectMuscle(key, recommended, moveFocus) {
    if (!LIBRARY[key]) {
      return;
    }

    tabs.forEach(function (tab) {
      var isActive = tab.getAttribute("data-muscle") === key;
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
      tab.tabIndex = isActive ? 0 : -1;
      if (isActive && moveFocus) {
        tab.focus();
      }
    });

    renderGroup(key, recommended);
  }

  if (tabs.length && panel) {
    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        selectMuscle(tab.getAttribute("data-muscle"), null, false);
      });

      tab.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          next = tabs[(index + 1) % tabs.length];
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          next = tabs[(index - 1 + tabs.length) % tabs.length];
        } else if (event.key === "Home") {
          next = tabs[0];
        } else if (event.key === "End") {
          next = tabs[tabs.length - 1];
        }

        if (next) {
          event.preventDefault();
          selectMuscle(next.getAttribute("data-muscle"), null, true);
        }
      });
    });

    renderGroup("legs", null);
  }

  /* ---------------------------------------------------------------------
     Programme buttons open the library on the matching muscle group
     --------------------------------------------------------------------- */

  Array.prototype.forEach.call(document.querySelectorAll("[data-programme]"), function (button) {
    button.addEventListener("click", function () {
      var programmeKey = button.getAttribute("data-programme");
      var start = button.getAttribute("data-start");
      var muscles = (button.getAttribute("data-muscles") || "").split(",").filter(Boolean);

      selectMuscle(start, [programmeKey], false);

      if (trainingSection) {
        trainingSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  /* ---------------------------------------------------------------------
     Equipment dialog
     --------------------------------------------------------------------- */

  var dialog = document.getElementById("equipment-dialog");
  var dialogImage = document.getElementById("dialog-image");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogSpecs = document.getElementById("dialog-specs");
  var dialogDesc = document.getElementById("dialog-desc");
  var lastTrigger = null;

  function openDialog(tile) {
    if (!dialog || typeof dialog.showModal !== "function") {
      return;
    }

    lastTrigger = tile;
    var title = tile.getAttribute("data-title") || "";
    var image = tile.getAttribute("data-img") || "";
    var specs = tile.getAttribute("data-specs") || "";
    var desc = tile.getAttribute("data-desc") || "";

    dialogTitle.textContent = title;
    dialogSpecs.textContent = specs;
    dialogDesc.textContent = desc;
    if (image) {
      dialogImage.src = image;
    }
    dialogImage.alt = title + " on the gym floor";

    dialog.showModal();
  }

  function closeDialog() {
    if (dialog && dialog.open) {
      dialog.close();
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll(".equipment-tile"), function (tile) {
    tile.addEventListener("click", function () {
      openDialog(tile);
    });
  });

  if (dialog) {
    var closeButton = dialog.querySelector(".dialog-close");
    if (closeButton) {
      closeButton.addEventListener("click", closeDialog);
    }

    dialog.addEventListener("click", function (event) {
      var rect = dialog.getBoundingClientRect();
      var inside =
        event.clientX >= rect.left && event.clientX <= rect.right &&
        event.clientY >= rect.top && event.clientY <= rect.bottom;
      if (!inside) {
        closeDialog();
      }
    });

    dialog.addEventListener("close", function () {
      if (lastTrigger) {
        lastTrigger.focus();
      }
    });
  }

  /* ---------------------------------------------------------------------
     Tour form (demo only: nothing is submitted anywhere)
     --------------------------------------------------------------------- */

  var form = document.getElementById("tour-form");
  var status = document.getElementById("form-status");

  if (form && status) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = form.querySelector("#name");
      var email = form.querySelector("#email");
      var problems = [];

      [name, email].forEach(function (field) {
        if (!field) {
          return;
        }
        var value = field.value.trim();
        var valid = value.length > 0;
        if (valid && field.type === "email") {
          valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
        }
        field.setAttribute("aria-invalid", valid ? "false" : "true");
        if (!valid) {
          problems.push(field === email ? "a valid email address" : "your name");
        }
      });

      if (problems.length) {
        status.textContent = "Please add " + problems.join(" and ") + ".";
        return;
      }

      var goal = form.querySelector("#goal");
      var goalText = goal ? goal.value.toLowerCase() : "training";
      status.textContent =
        "Thanks " + name.value.trim() + ". Your request for a tour is noted for " + goalText +
        ". This demo does not send email, so nothing has left this page.";
      form.reset();
    });
  }

  /* ---------------------------------------------------------------------
     Highlight the section you are reading
     --------------------------------------------------------------------- */

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }
          navLinks.forEach(function (link) {
            var active = link.getAttribute("href") === "#" + entry.target.id;
            if (active) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();
