(function () {
  "use strict";

  var APP = window.APP;
  APP.pages = APP.pages || {};
  APP.pages.savings = {};

  APP.pages.savings.previousMonth = function (month) {
    var parts = month.split("-");
    var date = new Date(Number(parts[0]), Number(parts[1]) - 2, 1);

    return date.getFullYear() + "-" +
      String(date.getMonth() + 1).padStart(2, "0");
  };

  APP.pages.savings.cell = function (text, className) {
    return APP.dom.el("td", className || "", text);
  };
  // Sets a fund's monthly contribution target in the selected month's plan.
  APP.pages.savings.setMonthlyGoal = function (categoryId, amount) {
    var budget = APP.model.budget(APP.state.settings.selectedMonth, true);
    var item = APP.model.budgetItem(budget, categoryId);

    if (!item) {
      item = { categoryId: categoryId, dollarTarget: 0 };
      budget.items.push(item);
    }

    item.dollarTarget = APP.utils.money(amount);
    APP.store.log("success", "Updated a savings fund's monthly goal from its target date.");
    APP.controller.commit();
  };

  // Live "save $X/month" hint under a goal and target-date pair of fields.
  APP.pages.savings.goalHint = function (goalField, dateField, currentBalance) {
    var hint = APP.dom.el("p", "field-hint full");

    function update() {
      var remaining = APP.utils.money(goalField.input.value) - (currentBalance || 0);
      var plan = APP.analytics.goalPlan(remaining, dateField.input.value, APP.utils.month(new Date()));

      hint.textContent = !plan ? "" :
        plan.months > 0 ?
          "To reach it by " + APP.controller.monthName(plan.targetMonth) + ": save " +
            APP.utils.currency(plan.perMonth) + " a month for " + plan.months +
            (plan.months === 1 ? " month." : " months.") :
          "That date has already passed.";
    }

    goalField.input.addEventListener("input", update);
    dateField.input.addEventListener("input", update);
    dateField.input.addEventListener("change", update);
    update();
    return hint;
  };

APP.pages.savings.openFundModal = function (onCreated) {
  var form = APP.dom.el("form", "form-grid");

    var name = APP.ui.field(
      "Savings fund name",
      "name",
      "text",
      "",
      {
        required: true,
        full: true,
        placeholder: "Example: Vacation Fund"
      }
    );

    var group = APP.ui.field(
      "Organization group",
      "group",
      "text",
      "Savings and Funds",
      {
        required: true
      }
    );

    var openingBalance = APP.ui.field(
      "Opening balance",
      "openingBalance",
      "number",
      "0",
      {
        min: "0",
        step: "0.01"
      }
    );

    var openingMonth = APP.ui.field(
      "Opening-balance effective month",
      "openingBalanceEffectiveMonth",
      "month",
      APP.state.settings.selectedMonth
    );

    var monthlyGoal = APP.ui.field(
      "Monthly contribution goal",
      "monthlyGoal",
      "number",
      "0",
      {
        min: "0",
        step: "0.01"
      }
    );

    var eventualGoal = APP.ui.field(
      "Eventual savings goal",
      "eventualSavingsGoal",
      "number",
      "0",
      {
        min: "0",
        step: "0.01"
      }
    );

    var eventualDate = APP.ui.field(
      "Desired eventual-goal date",
      "eventualSavingsGoalDate",
      "month",
      ""
    );

    var goalHint = APP.pages.savings.goalHint(eventualGoal, eventualDate, 0);

    name.root.classList.add("full");
    group.root.classList.add("full");
    monthlyGoal.root.classList.add("full");

    form.appendChild(APP.ui.formSection("", [name, group]));
    form.appendChild(APP.ui.formSection("Starting balance", [openingBalance, openingMonth]));
    form.appendChild(APP.ui.formSection("Goals", [monthlyGoal, eventualGoal, eventualDate, goalHint]));

    // With a target date and no monthly goal typed, use the amount the date requires.
    function fillMonthlyFromDate() {
      var plan = APP.analytics.goalPlan(
        APP.utils.money(eventualGoal.input.value) - APP.utils.money(openingBalance.input.value),
        eventualDate.input.value,
        APP.utils.month(new Date())
      );

      if (plan && plan.months > 0 && !APP.utils.money(monthlyGoal.input.value)) {
        monthlyGoal.input.value = APP.ui.formatMoneyText(plan.perMonth);
      }
    }

    eventualDate.input.addEventListener("change", fillMonthlyFromDate);

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var fundName = APP.utils.text(name.input.value);
      var duplicate = APP.state.categories.some(function (category) {
        return !category.archived &&
          APP.utils.header(category.name) ===
          APP.utils.header(fundName);
      });

      if (!fundName) {
        APP.dom.toast("Enter a savings fund name.", "danger");
        return;
      }

      if (duplicate) {
        APP.dom.toast(
          "An active category or savings fund already uses that name.",
          "danger"
        );
        return;
      }

      var fund = {
        id: APP.utils.id("cat"),
        group: APP.utils.text(group.input.value) || "Savings and Funds",
        name: fundName,
        isSavingsFund: true,
        isDebtCategory: false,
        isTemporary: false,
        archived: false,
        openingBalance: APP.utils.money(openingBalance.input.value),
        openingBalanceEffectiveMonth: openingMonth.input.value || "",
        eventualSavingsGoal:
          APP.utils.money(eventualGoal.input.value),
        eventualSavingsGoalDate:
          eventualDate.input.value || "",
        createdAt: new Date().toISOString()
      };

      APP.state.categories.push(fund);

      var budget = APP.model.budget(
        APP.state.settings.selectedMonth,
        true
      );

      if (APP.utils.money(monthlyGoal.input.value) > 0) {
        budget.items.push({
          categoryId: fund.id,
          dollarTarget:
            APP.utils.money(monthlyGoal.input.value)
        });
      }

      APP.store.log(
        "success",
        "Created savings fund: " + fund.name + "."
      );

           if (typeof onCreated === "function") {
        onCreated(fund);
      }

      APP.ui.closeModal();
      APP.controller.commit();
    });

    var actions = APP.dom.el("div", "modal-actions full");
    var cancel = APP.ui.button("Cancel");
    var save = APP.ui.button(
      "Create savings fund",
      "button-primary"
    );

    save.type = "submit";

    cancel.addEventListener("click", APP.ui.closeModal);

    actions.appendChild(cancel);
    actions.appendChild(save);
    form.appendChild(actions);

    APP.ui.modal("Add savings fund", form, { size: "sheet" });
  };
  // ---- Transfers between funds

  APP.pages.savings.fundName = function (id) {
    var category = APP.model.categories().byId[id];
    return category ? category.name : "Deleted fund";
  };

  // Moves money from one savings fund to another, e.g. pulling from the Emergency Fund
  // into the Car Fund before paying for a repair out of it.
  APP.pages.savings.openTransferModal = function (fromId, toId) {
    var funds = APP.model.activeSavingsFunds().slice().sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });

    if (funds.length < 2) {
      APP.dom.toast("Add at least two savings funds to move money between them.", "danger");
      return;
    }

    function options() {
      return funds.map(function (fund) {
        return {
          value: fund.id,
          label: fund.name + " · " + APP.utils.currency(APP.analytics.fundBalanceNow(fund.id))
        };
      });
    }

    var form = APP.dom.el("form", "form-grid transfer-form");
    var from = APP.ui.field("From", "fromId", "select", fromId || "", { options: options(), full: true });
    var to = APP.ui.field("To", "toId", "select", toId || "", { options: options(), full: true });
    var amount = APP.ui.field("Amount", "amount", "number", "", { min: "0", step: "0.01", required: true });
    var date = APP.ui.field("Date", "date", "date", APP.utils.isoDate(new Date()), { required: true });
    var note = APP.ui.field("Note (optional)", "note", "text", "", {
      full: true,
      placeholder: "Example: Covering the car repair"
    });
    var swap = APP.ui.button("⇅ Swap", "button-quiet transfer-swap");
    var hint = APP.dom.el("p", "field-hint full");
    var useAll = APP.ui.button("Move it all", "button-quiet transfer-all");

    // Pick sensible defaults: the given fund, else the fund with the most money.
    if (!fromId) {
      from.input.value = funds.slice().sort(function (a, b) {
        return APP.analytics.fundBalanceNow(b.id) - APP.analytics.fundBalanceNow(a.id);
      })[0].id;
    }

    if (!toId || to.input.value === from.input.value) {
      to.input.value = funds.filter(function (fund) {
        return fund.id !== from.input.value;
      })[0].id;
    }

    function available() {
      return APP.analytics.fundBalanceNow(from.input.value);
    }

    function update() {
      var have = available();
      var want = APP.utils.money(amount.input.value);
      var same = from.input.value === to.input.value;

      hint.className = "field-hint full" + (same || want > have ? " warning-text" : "");
      hint.textContent = same ?
        "Choose two different funds." :
        APP.pages.savings.fundName(from.input.value) + " has " + APP.utils.currency(have) + "." +
          (want > 0 ? " After this: " + APP.utils.currency(have - want) + " left, and " +
            APP.pages.savings.fundName(to.input.value) + " will have " +
            APP.utils.currency(APP.analytics.fundBalanceNow(to.input.value) + want) + "." : "") +
          (want > have ? " That's more than it holds." : "");
      useAll.hidden = !(have > 0);
    }

    swap.addEventListener("click", function () {
      var first = from.input.value;
      from.input.value = to.input.value;
      to.input.value = first;
      update();
    });

    useAll.addEventListener("click", function () {
      amount.input.value = APP.ui.formatMoneyText(Math.max(0, available()));
      update();
    });

    [from.input, to.input, amount.input].forEach(function (input) {
      input.addEventListener("input", update);
      input.addEventListener("change", update);
    });

    var swapRow = APP.dom.el("div", "transfer-swap-row full");
    swapRow.appendChild(swap);

    var amountRow = APP.dom.el("div", "transfer-amount-row full");
    amountRow.appendChild(hint);
    amountRow.appendChild(useAll);

    form.appendChild(APP.ui.formSection("", [from, swapRow, to]));
    form.appendChild(APP.ui.formSection("", [amount, date, amountRow, note]));
    update();

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var value = APP.utils.money(amount.input.value);

      if (from.input.value === to.input.value) {
        APP.dom.toast("Choose two different funds.", "danger");
        return;
      }

      if (!(value > 0)) {
        APP.dom.toast("Enter an amount to move.", "danger");
        return;
      }

      if (!APP.utils.parseDate(date.input.value)) {
        APP.dom.toast("Enter a valid date.", "danger");
        return;
      }

      if (value > available() && !window.confirm(
        APP.pages.savings.fundName(from.input.value) + " only has " + APP.utils.currency(available()) +
        ". Move " + APP.utils.currency(value) + " anyway? Its balance will go negative.")) {
        return;
      }

      var transfer = {
        id: APP.utils.id("xfer"),
        date: date.input.value,
        month: date.input.value.slice(0, 7),
        fromId: from.input.value,
        toId: to.input.value,
        amount: value,
        note: APP.utils.text(note.input.value),
        createdAt: new Date().toISOString()
      };

      APP.state.transfers.push(transfer);
      APP.store.log("success", "Moved " + APP.utils.currency(value) + " from " +
        APP.pages.savings.fundName(transfer.fromId) + " to " + APP.pages.savings.fundName(transfer.toId) + ".");
      APP.ui.closeModal();
      APP.controller.commit();
      APP.dom.toast("Moved " + APP.utils.currency(value) + " to " +
        APP.pages.savings.fundName(transfer.toId) + ".", "success");
    });

    var actions = APP.dom.el("div", "modal-actions full");
    var cancel = APP.ui.button("Cancel");
    var save = APP.ui.button("Move money", "button-primary");

    save.type = "submit";
    cancel.addEventListener("click", APP.ui.closeModal);
    actions.appendChild(cancel);
    actions.appendChild(save);
    form.appendChild(actions);

    APP.ui.modal("Transfer between funds", form, { size: "sheet" });
  };

  APP.pages.savings.removeTransfer = function (transferId) {
    var transfer = APP.state.transfers.filter(function (item) {
      return item.id === transferId;
    })[0];

    if (!transfer || !window.confirm("Undo moving " + APP.utils.currency(transfer.amount) + " from " +
        APP.pages.savings.fundName(transfer.fromId) + " to " + APP.pages.savings.fundName(transfer.toId) + "?")) {
      return;
    }

    APP.state.transfers = APP.state.transfers.filter(function (item) {
      return item.id !== transferId;
    });
    APP.store.log("info", "Undid a transfer between savings funds.");
    APP.controller.commit();
  };

  // The selected month's transfers, newest first.
  APP.pages.savings.transferList = function (month) {
    var items = (APP.state.transfers || []).filter(function (transfer) {
      return transfer.month === month;
    }).sort(function (a, b) {
      return a.date < b.date ? 1 : a.date > b.date ? -1 : String(b.createdAt).localeCompare(String(a.createdAt));
    });

    var section = APP.dom.el("section", "transfer-section");
    var head = APP.dom.el("div", "transfer-section-head");

    head.appendChild(APP.dom.el("h3", "", "Transfers in " + APP.controller.monthName(month)));
    section.appendChild(head);

    if (!items.length) {
      section.appendChild(APP.dom.el("p", "muted transfer-empty",
        "No money moved between funds this month. Use Transfer to pull from one fund into another before you spend it."));
      return section;
    }

    var list = APP.dom.el("ul", "transfer-list");

    items.forEach(function (transfer) {
      var row = APP.dom.el("li", "transfer-row");
      var main = APP.dom.el("div", "transfer-main");
      var route = APP.dom.el("strong", "transfer-route");
      var undo = APP.ui.button("Undo", "button-quiet transfer-undo");
      var date = APP.utils.parseDate(transfer.date);

      route.appendChild(APP.dom.el("span", "", APP.pages.savings.fundName(transfer.fromId)));
      route.appendChild(APP.dom.el("span", "transfer-arrow", " → "));
      route.appendChild(APP.dom.el("span", "", APP.pages.savings.fundName(transfer.toId)));
      main.appendChild(route);
      main.appendChild(APP.dom.el("small", "muted",
        (date ? date.toLocaleDateString("en-US", { month: "short", day: "numeric" }) : transfer.date) +
        (transfer.note ? " · " + transfer.note : "")));

      undo.addEventListener("click", function () {
        APP.pages.savings.removeTransfer(transfer.id);
      });

      row.appendChild(main);
      row.appendChild(APP.dom.el("span", "transfer-amount", APP.utils.currency(transfer.amount)));
      row.appendChild(undo);
      list.appendChild(row);
    });

    section.appendChild(list);
    return section;
  };

  APP.pages.savings.fundCard = function (fund, priorMonth) {
    var card = APP.dom.el("article", "item-card fund-item" + (fund.category.archived ? " is-archived" : ""));
    var head = APP.dom.el("div", "item-card-head");
    var title = APP.dom.el("div", "item-card-title");
    var edit = APP.ui.button("Edit", "button-quiet item-card-edit");

    title.appendChild(APP.dom.el("h3", "", fund.category.name));

    if (fund.category.archived) {
      title.appendChild(APP.ui.pill("Archived"));
    } else if (fund.eventualGoal > 0 && fund.remainingEventual <= 0) {
      title.appendChild(APP.ui.pill("Goal reached", "pill-good"));
    }

    edit.addEventListener("click", function () {
      APP.pages.categories.openModal(fund.category.id);
    });

    var cardActions = APP.dom.el("div", "item-card-actions");

    if (!fund.category.archived) {
      var move = APP.ui.button("Transfer", "button-quiet item-card-edit");

      move.title = "Move money from " + fund.category.name + " to another fund";
      move.addEventListener("click", function () {
        APP.pages.savings.openTransferModal(fund.category.id);
      });
      cardActions.appendChild(move);
    }

    cardActions.appendChild(edit);
    head.appendChild(title);
    head.appendChild(cardActions);
    card.appendChild(head);

    // Balance, and progress toward the eventual goal when there is one.
    var balance = APP.dom.el("div", "item-card-figure");
    balance.appendChild(APP.dom.el("strong", "", APP.utils.currency(fund.balance)));

    if (fund.eventualGoal > 0) {
      balance.appendChild(APP.dom.el("span", "muted", "of " + APP.utils.currency(fund.eventualGoal) + " goal"));
    } else {
      balance.appendChild(APP.dom.el("span", "muted", "saved"));
    }

    card.appendChild(balance);

    if (fund.eventualGoal > 0) {
      var progress = APP.dom.el("div", "item-card-progress");
      progress.appendChild(APP.ui.progress(fund.balance, fund.eventualGoal));
      progress.appendChild(APP.dom.el("span", "", Math.min(100, fund.eventualProgress).toFixed(0) + "%"));
      card.appendChild(progress);
    }

    // This month at a glance.
    var stats = APP.dom.el("div", "card-stats");
    var net = fund.deposits - fund.withdrawals + fund.transfersIn - fund.transfersOut;

    stats.appendChild(APP.ui.stat("This month",
      (net > 0 ? "+" : net < 0 ? "−" : "") + APP.utils.currency(Math.abs(net)),
      net > 0 ? "money-income" : net < 0 ? "money-expense" : "muted"));
    stats.appendChild(APP.ui.stat("Monthly goal",
      fund.monthlyGoal > 0 ? APP.utils.currency(fund.monthlyGoal) : "Not set",
      fund.monthlyGoal > 0 ? "" : "muted"));
    stats.appendChild(APP.ui.stat("End of month", APP.utils.currency(fund.projectedMonthlyBalance)));
    card.appendChild(stats);

    var moves = [];

    if (fund.deposits > 0) {
      moves.push("+" + APP.utils.currency(fund.deposits) + " added");
    }

    if (fund.withdrawals > 0) {
      moves.push("−" + APP.utils.currency(fund.withdrawals) + " used");
    }

    if (fund.transfersIn > 0) {
      moves.push("+" + APP.utils.currency(fund.transfersIn) + " transferred in");
    }

    if (fund.transfersOut > 0) {
      moves.push("−" + APP.utils.currency(fund.transfersOut) + " transferred out");
    }

    if (moves.length > 1 || fund.transfersIn > 0 || fund.transfersOut > 0) {
      card.appendChild(APP.dom.el("p", "item-card-note",
        moves.join(" · ") + " · started the month at " +
        APP.utils.currency(APP.model.savingsBalance(fund.category.id, priorMonth))));
    }

    // Plan toward the target date.
    var plan = fund.targetPlan;

    if (fund.eventualGoal > 0 && fund.remainingEventual > 0) {
      var planBox = APP.dom.el("div", "item-card-plan");

      if (plan && plan.months > 0) {
        var short = fund.monthlyGoal > 0 && fund.monthlyGoal < plan.perMonth;

        planBox.appendChild(APP.dom.el("p", "",
          "Save " + APP.utils.currency(plan.perMonth) + "/mo to reach it by " +
          APP.controller.monthName(plan.targetMonth) + " (" + plan.months +
          (plan.months === 1 ? " month left)" : " months left)")));

        if (short) {
          planBox.appendChild(APP.dom.el("p", "warning-text",
            "Your goal is " + APP.utils.currency(plan.perMonth - fund.monthlyGoal) + "/mo short."));
        }

        if (Math.abs(fund.monthlyGoal - plan.perMonth) >= 0.01) {
          var useIt = APP.ui.button("Use as this month's goal", "button-quiet");

          useIt.addEventListener("click", function () {
            APP.pages.savings.setMonthlyGoal(fund.category.id, plan.perMonth);
          });
          planBox.appendChild(useIt);
        }
      } else if (plan) {
        planBox.classList.add("is-late");
        planBox.appendChild(APP.dom.el("p", "danger",
          "Target date (" + APP.controller.monthName(plan.targetMonth) + ") has passed with " +
          APP.utils.currency(fund.remainingEventual) + " to go."));
      } else if (fund.monthlyGoal > 0) {
        planBox.appendChild(APP.dom.el("p", "",
          APP.utils.currency(fund.remainingEventual) + " to go · about " +
          Math.ceil(fund.estimatedMonthsRemaining) + " months at your monthly goal (" +
          fund.estimatedCompletionMonth + ")"));
      } else {
        planBox.appendChild(APP.dom.el("p", "muted",
          APP.utils.currency(fund.remainingEventual) + " to go. Add a target date or monthly goal to plan it."));
      }

      card.appendChild(planBox);
    }

    return card;
  };

  APP.pages.savings.render = function () {
    var root = APP.dom.refs.pages.savings;
    var month = APP.state.settings.selectedMonth;
    var priorMonth = APP.pages.savings.previousMonth(month);
    var funds = APP.analytics.savingsFunds(month);

    var totalBalance = APP.utils.sum(funds, function (fund) {
      return fund.balance;
    });

    var deposits = APP.utils.sum(funds, function (fund) {
      return fund.deposits;
    });

    var withdrawals = APP.utils.sum(funds, function (fund) {
      return fund.withdrawals;
    });

    var monthlyTarget = APP.utils.sum(funds, function (fund) {
      return fund.monthlyGoal;
    });

    APP.dom.clear(root);

    var page = APP.dom.el("section", "panel savings-page");
    var headerActions = APP.dom.el("div", "button-row");
    var addFund = APP.ui.button("+ Add fund", "button-primary");
    var transfer = APP.ui.button("⇄ Transfer");

    addFund.addEventListener("click", function () {
      APP.pages.savings.openFundModal();
    });

    transfer.title = "Move money from one savings fund to another";
    transfer.addEventListener("click", function () {
      APP.pages.savings.openTransferModal();
    });

    headerActions.appendChild(transfer);
    headerActions.appendChild(addFund);

    page.appendChild(APP.ui.panelHeader(
      "Savings & Goals",
      "Savings-funded expenses come out of their fund and don't count as normal spending. Transfers move money between funds.",
      headerActions
    ));

    var hero = APP.dom.el("div", "fund-hero savings-summary");
    hero.appendChild(APP.ui.currencyCard("Total saved", totalBalance));
    hero.appendChild(APP.ui.currencyCard("Added this month", deposits, "success"));
    hero.appendChild(APP.ui.currencyCard("Used this month", withdrawals, "danger"));
    hero.appendChild(APP.ui.currencyCard("Monthly target", monthlyTarget));
    page.appendChild(hero);

    if (!funds.length) {
      page.appendChild(APP.ui.empty("No savings funds yet. Add one to start tracking."));
      root.appendChild(page);
      return;
    }

    // Archived funds (for example a temporary fund that ended) move to their own
    // collapsed section so they stop crowding the active ones.
    var active = funds.filter(function (fund) {
      return !fund.category.archived;
    });
    var archived = funds.filter(function (fund) {
      return fund.category.archived;
    });
    var grid = APP.dom.el("div", "item-card-grid");

    active.forEach(function (fund) {
      grid.appendChild(APP.pages.savings.fundCard(fund, priorMonth));
    });

    if (!active.length) {
      grid.appendChild(APP.ui.empty("All of your savings funds are archived."));
    }

    page.appendChild(grid);

    if (APP.model.activeSavingsFunds().length > 1 || (APP.state.transfers || []).length) {
      page.appendChild(APP.pages.savings.transferList(month));
    }

    if (archived.length) {
      var box = APP.dom.el("details", "category-archived savings-archived");
      var archivedGrid = APP.dom.el("div", "item-card-grid");

      box.open = Boolean(APP.pages.savings.archivedOpen);
      box.appendChild(APP.dom.el("summary", "", "Archived funds (" + archived.length + ")"));
      box.addEventListener("toggle", function () {
        APP.pages.savings.archivedOpen = box.open;
      });

      archived.forEach(function (fund) {
        archivedGrid.appendChild(APP.pages.savings.fundCard(fund, priorMonth));
      });

      box.appendChild(archivedGrid);
      page.appendChild(box);
    }

    root.appendChild(page);
  };
}());
