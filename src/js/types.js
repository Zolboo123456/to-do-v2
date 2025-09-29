const typesDiv = document.getElementById("types");

export const displayTypes = (types) => {
  typesDiv.innerHTML = "";

  if (types.length > 0) {
    typesDiv.innerText = "List of Task Types";
    typesDiv.style.marginTop = "60px";
    typesDiv.style.textAlign = "center";
  }

  types.forEach((type, index) => {
    let upperText = type.value.toUpperCase();

    const newDiv = document.createElement("div");
    newDiv.className = "type-item";
    newDiv.dataset.index = index;

    const span = document.createElement("span");
    span.className = "type-text";
    span.textContent = upperText;

    newDiv.appendChild(span);
    newDiv.style.padding = "10px";
    newDiv.style.borderRadius = "8px";
    newDiv.style.backgroundColor = "white";
    newDiv.style.color = type.color;
    newDiv.style.margin = "10px";
    newDiv.style.textAlign = "center";
    newDiv.style.fontWeight = "700";

    typesDiv.appendChild(newDiv);
  });
};
