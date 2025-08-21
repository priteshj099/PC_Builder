let display = sessionStorage.getItem("display");

    const tempDiv=document.createElement("div");
    tempDiv.innerHTML=display;

    const remove=tempDiv.querySelectorAll(".addbutton");

    remove.forEach(el => el.classList.remove("addbutton"));

    sessionStorage.setItem("display",tempDiv.innerHTML);

    display = sessionStorage.getItem("display");
    if (display) {
        document.querySelector(".list").innerHTML = display;
    }

const getTotalBtn=document.querySelector(".floating-button");

    const total=sessionStorage.getItem("total");
    getTotalBtn.addEventListener("click",()=>{
    const display = sessionStorage.getItem("display");
    if (!display) return;

    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = display;

    const priceElements = tempDiv.querySelectorAll(".productname p:nth-child(2)");
    const prices = Array.from(priceElements).map(p => {
        const priceText = p.textContent.trim();
        const numeric = priceText.match(/\d+/g);
        return numeric ? parseInt(numeric.join("")) : 0;
    });

    const total = prices.reduce((sum, price) => sum + price, 0);
    console.log("Total Price:", total);
    sessionStorage.setItem("total",total);
    alert("TotalPrice="+total);
    getTotalBtn.innerHTML=`<p style="
    color: aquamarine;
    font-weight: 600;font-size: xx-large;">₹${total}</p>`;
    });


