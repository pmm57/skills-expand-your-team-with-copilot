function createSharingControls(activityName) {
  const url = new URL("/static/index.html", window.location.origin);
  url.searchParams.set("activity", activityName);

  const controls = document.createElement("div");
  controls.className = "sharing-controls";

  const buttons = document.createElement("div");
  buttons.className = "sharing-buttons";
  const status = document.createElement("p");
  status.className = "sharing-status";
  status.setAttribute("role", "status");

  const manualCopy = document.createElement("div");
  manualCopy.className = "manual-copy hidden";
  const label = document.createElement("label");
  label.textContent = "Copy this link:";
  const input = document.createElement("input");
  input.type = "text";
  input.readOnly = true;
  input.value = url.href;
  label.appendChild(input);
  manualCopy.appendChild(label);

  if (typeof navigator.share === "function") {
    const shareButton = document.createElement("button");
    shareButton.type = "button";
    shareButton.textContent = "Share";
    shareButton.setAttribute("aria-label", `Share ${activityName}`);
    shareButton.addEventListener("click", async () => {
      try {
        await navigator.share({ title: activityName, url: url.href });
      } catch (error) {
        if (error.name !== "AbortError") {
          status.textContent = "Could not open sharing. Please copy the link instead.";
        }
      }
    });
    buttons.appendChild(shareButton);
  }

  const copyButton = document.createElement("button");
  copyButton.type = "button";
  copyButton.textContent = "Copy link";
  copyButton.setAttribute("aria-label", `Copy link to ${activityName}`);
  copyButton.addEventListener("click", async () => {
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        throw new Error("Clipboard is unavailable");
      }
      await navigator.clipboard.writeText(url.href);
      manualCopy.classList.add("hidden");
      status.textContent = "Link copied.";
    } catch (error) {
      status.textContent = "Automatic copying is unavailable. Copy the link below.";
      manualCopy.classList.remove("hidden");
      input.focus();
      input.select();
    }
  });
  buttons.appendChild(copyButton);
  controls.append(buttons, status, manualCopy);
  return controls;
}
