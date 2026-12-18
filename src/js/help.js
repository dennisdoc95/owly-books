export function initHelp() {
    const helpButton = document.getElementById("help-button");
    const helpDialog = document.getElementById("help-dialog");

    helpButton.addEventListener("click", () => {
        helpDialog.showModal();
    });
}