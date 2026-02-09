/* global $, snowboardingTutorHourlyRate */
$(function () {
  const $hours = $("#hoursInput");
  const $error = $("#hoursError");
  const $total = $("#totalOutput");

  // hourly rate passed from Razor as a JS number
  const rate = Number(window.snowboardingTutorHourlyRate);
// This function displays the error message to the user
  function showError(msg) {
    $error.text(msg).removeClass("d-none");
    $total.val("");
  }

  // This function clears the error message from the user
  function clearError() {
    $error.addClass("d-none");
  }

  // This function parses the hours input from the user
  function parseHours() {
    const raw = String($hours.val()).trim();
    if (!raw) return NaN;
    return Number(raw);
  }

  // This function calculates the total cost of the snowboarding tutor
  $("#calcBtn").on("click", function () {
    const hours = parseHours();

    // This checks if the hours input is a valid number and is greater than 0
    if (!Number.isFinite(hours) || hours <= 0) {
      showError("Please enter a positive number of hours.");
      return;
    }

    clearError();
    // This calculates the total cost of the snowboarding tutor
    const total = hours * rate;
    // This displays the total cost of the snowboarding tutor to the user
    $total.val(total.toLocaleString(undefined, { style: "currency", currency: "USD" }));
  });

  // This function clears the validation as they type
  $hours.on("input", function () {
    clearError();
  });
});

