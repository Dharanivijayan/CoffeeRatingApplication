const coffeeList = document.getElementById("coffeeList");
const leaderText = document.getElementById("leader");

async function loadCoffees() {
    const response = await fetch("/items");
    const coffees = await response.json();

    coffeeList.textContent = "";

    coffees.forEach((coffee, index) => {
        const card = document.createElement("div");
        card.className = "coffee-card";

        if (index === 0 && coffee.votes > 0) {
            card.classList.add("leader");
        }

        const name = document.createElement("h2");
        name.textContent = coffee.name;

        const votes = document.createElement("p");
        votes.textContent = "Votes: " + coffee.votes;

        const button = document.createElement("button");
        button.textContent = "Vote ☕";

        button.addEventListener("click", async () => {
            button.disabled = true;

            try {
                const voteResponse = await fetch(
                    `/items/${coffee.id}/vote`,
                    { method: "POST" }
                );

                if (!voteResponse.ok) {
                    throw new Error("Voting failed");
                }

                await loadCoffees();
            } catch (error) {
                alert("Unable to save your vote. Please try again.");
            } finally {
                button.disabled = false;
            }
        });

        card.append(name, votes, button);
        coffeeList.appendChild(card);
    });

    if (coffees.length > 0 && coffees[0].votes > 0) {
        leaderText.textContent = coffees[0].name;
    } else {
        leaderText.textContent = "No votes yet";
    }
}

loadCoffees();