
/* =========================================================
   HEAT-SMART BUSINESS
   Interactive features for the campaign website

   Features:
   1. Interactive PAGASA heat-index cards
   2. Heat-readiness checklist
   3. Business adaptation budget planner

   Built with plain JavaScript. No frameworks or APIs.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* =======================================================
     FEATURE 1: INTERACTIVE HEAT-INDEX CARDS
     ======================================================= */

  // Connect each heat-index button to its information panel.
  const heatCardPairs = [
    {
      button: "heat-button-caution",
      panel: "heat-panel-caution"
    },
    {
      button: "heat-button-extreme-caution",
      panel: "heat-panel-extreme-caution"
    },
    {
      button: "heat-button-danger",
      panel: "heat-panel-danger"
    },
    {
      button: "heat-button-extreme-danger",
      panel: "heat-panel-extreme-danger"
    }
  ];

  heatCardPairs.forEach(function (card) {
    const button = document.getElementById(card.button);
    const panel = document.getElementById(card.panel);

    // Skip this card safely if an element is missing.
    if (!button || !panel) {
      return;
    }

    button.addEventListener("click", function () {
      const isCurrentlyExpanded =
        button.getAttribute("aria-expanded") === "true";

      // Close the selected card if it is already open.
      panel.hidden = isCurrentlyExpanded;
      button.setAttribute(
        "aria-expanded",
        String(!isCurrentlyExpanded)
      );
    });
  });


  /* =======================================================
     FEATURE 2: HEAT-READINESS CHECKLIST
     ======================================================= */

  const checklistForm = document.getElementById("checklist-form");

  if (checklistForm) {

    const checklistBoxes = checklistForm.querySelectorAll(
      'input[name="readiness"]'
    );

    const scoreDisplay = document.getElementById("readiness-score");
    const labelDisplay = document.getElementById("readiness-label");
    const messageDisplay = document.getElementById("readiness-message");

    // Tracks whether the visitor has started using the checklist.
    let checklistStarted = false;

    function updateChecklist() {

      // Count how many practices have been checked.
      let score = 0;

      checklistBoxes.forEach(function (checkbox) {
        if (checkbox.checked) {
          score++;
        }
      });

      // Update the numerical score.
      if (scoreDisplay) {
        scoreDisplay.textContent = score;
      }

      // Show the initial instruction before the visitor starts.
      if (!checklistStarted) {
        if (labelDisplay) {
          labelDisplay.textContent =
            "Check the practices that are in place to see your result.";
        }

        if (messageDisplay) {
          messageDisplay.textContent = "";
        }

        return;
      }

      // Determine the self-assessment category.
      let resultLabel = "";
      let resultMessage = "";

      if (score <= 3) {
        resultLabel = "Needs improvement";
        resultMessage =
          "Consider prioritizing basic heat-prevention measures, such as accessible drinking water, shaded rest areas, and worker awareness.";
      } else if (score <= 6) {
        resultLabel = "Developing readiness";
        resultMessage =
          "Your business has started preparing for extreme heat. Review the unchecked practices and identify which improvements are most important.";
      } else if (score <= 8) {
        resultLabel = "Good preparation";
        resultMessage =
          "Your business has several useful practices in place. Continue reviewing workplace conditions and improving areas that still need attention.";
      } else {
        resultLabel = "Strong preparation";
        resultMessage =
          "Your business reports having most of the listed practices in place. Continue checking actual workplace hazards and maintaining these measures.";
      }

      if (labelDisplay) {
        labelDisplay.textContent = resultLabel;
      }

      if (messageDisplay) {
        messageDisplay.textContent = resultMessage;
      }
    }

    // Update the score whenever a checkbox changes.
    checklistBoxes.forEach(function (checkbox) {
      checkbox.addEventListener("change", function () {
        checklistStarted = true;
        updateChecklist();
      });
    });

    // Restore the original state when the visitor clears the form.
    checklistForm.addEventListener("reset", function () {
      checklistStarted = false;

      // Wait until the browser has reset the checkboxes.
      setTimeout(updateChecklist, 0);
    });

    // Display the initial checklist state.
    updateChecklist();
  }


  /* =======================================================
     FEATURE 3: BUSINESS ADAPTATION BUDGET PLANNER
     ======================================================= */

  const budgetForm = document.getElementById("budget-form");

  if (budgetForm) {

    const budgetInputs = budgetForm.querySelectorAll(".budget-input");
    const budgetMessage = document.getElementById("budget-message");

    // Format the total as Philippine pesos.
    const pesoFormatter = new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

    function calculateBudget() {

      let total = 0;
      let hasInvalidInput = false;

      // Check every budget field.
      budgetInputs.forEach(function (input) {

        const enteredValue = input.value.trim();

        // An empty field counts as zero.
        if (enteredValue === "") {
          input.setAttribute("aria-invalid", "false");
          return;
        }

        const amount = Number(enteredValue);

        // Reject negative, invalid, or non-finite amounts.
        if (
          !input.validity.valid ||
          !Number.isFinite(amount) ||
          amount < 0
        ) {
          hasInvalidInput = true;
          input.setAttribute("aria-invalid", "true");
          return;
        }

        input.setAttribute("aria-invalid", "false");
        total += amount;
      });

      // Display an error instead of calculating invalid entries.
      if (hasInvalidInput) {
        if (budgetMessage) {
          budgetMessage.textContent =
            "Please check your entries. Use valid amounts of zero or more Philippine pesos.";
        }

        return;
      }

      // Display the calculated total.
      if (budgetMessage) {
        budgetMessage.textContent =
          "Your estimated heat-preparation budget is " +
          pesoFormatter.format(total) +
          ". This total is based only on the amounts you entered.";
      }
    }

    // Update the estimate when an amount changes.
    budgetInputs.forEach(function (input) {
      input.addEventListener("input", calculateBudget);
    });

    // Clear the result and validation messages when reset.
    budgetForm.addEventListener("reset", function () {

      setTimeout(function () {

        budgetInputs.forEach(function (input) {
          input.setAttribute("aria-invalid", "false");
        });

        if (budgetMessage) {
          budgetMessage.textContent =
             "Your estimated heat-preparation budget is ₱0.00. Enter your expenses to update the total.";
        }

      }, 0);
    });

  }

});
