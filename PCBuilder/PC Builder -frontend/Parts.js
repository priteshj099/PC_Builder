document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const type = params.get("type")?.trim();

    fetch(`http://localhost:8080/Parts/component/${type}`)
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById("all-products");
            const container1 = document.getElementById("all-parts");
            container.innerHTML = ""; // Clear previous content

            data.forEach(component => {
                // Create a new productdiv
                const productDiv = document.createElement("div");
                productDiv.classList.add("productdiv");
                productDiv.style.marginBottom = "30px";

                // Create the inner product
                productDiv.innerHTML = `
                    <div class="product">
                        <div class="productname">
                            <p style="background-color: #594157; color: pink;margin-right:60px;">ID: ${component.componentId}</p>
                            <p style="background-color: #594157; color: skyblue;margin-right:60px;">Price: ₹${component.componentPrice}</p>
                            <h3 style="background-color: #594157; color: white;margin-right:20px;">${component.componentName}</h3>
                        </div>
                        <div class="adddiv">
                            <button style="background-color: rgb(244, 214, 43);" id="addbutton">Add</button>
                        </div>
                    </div>
                `;
                // Append the div to container
                container.appendChild(productDiv);
            });

            const addbut = document.querySelectorAll("#addbutton");

addbut.forEach(button => {
    button.addEventListener("click", function () {
        let stored = this.closest(".product");

    // Store the HTML (not the DOM node) of this div
    let storedHTML = stored.outerHTML;

    let changeSectionInfo=sessionStorage.setItem("change",storedHTML);

    // Get existing data from sessionStorage
    let existingHTML = sessionStorage.getItem("display") || "";

    // Append current product's HTML to the existing HTML
    let updatedHTML = existingHTML + storedHTML;

    // Save updated content back to sessionStorage
    sessionStorage.setItem("display", updatedHTML);

    alert("Product added successfully");

    // Redirect to PCSections.html
    window.location.href = "PCSections.html";
    });
});

        })
        .catch(error => {
            console.error("Error fetching components:", error);
        });
});
