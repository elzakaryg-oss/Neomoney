function requestWithdraw() {
  let wallet = document.getElementById("wallet").value;

  if (!wallet) return alert("Enter wallet address");

  if (coins < 200) {
    return alert("Minimum 200 coins required");
  }

  let request = {
    user: currentUser,
    amount: coins,
    wallet: wallet,
    status: "pending"
  };

  let requests = JSON.parse(localStorage.getItem("withdrawals")) || [];
  requests.push(request);
  localStorage.setItem("withdrawals", JSON.stringify(requests));

  coins = 0;
  save();
  update();

  alert("Withdrawal request sent!");
}
