// Gives an element with role="button" the keyboard behaviour of a real button:
// Enter and Space send it one click, which its click handler then treats like
// a mouse click. Modifier keys are passed along.
export function clickOnEnterOrSpace(event: KeyboardEvent): void {
  // Ignore keys typed in something inside the element, e.g. a name being edited.
  if (event.target !== event.currentTarget || event.isComposing) {
    return;
  }
  if (event.key !== "Enter" && event.key !== " ") {
    return;
  }
  // Keep Space from scrolling the panel.
  event.preventDefault();
  if (event.repeat) {
    return;
  }
  const { ctrlKey, metaKey, altKey, shiftKey } = event;
  event.target.dispatchEvent(
    new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      ctrlKey,
      metaKey,
      altKey,
      shiftKey,
    })
  );
}
