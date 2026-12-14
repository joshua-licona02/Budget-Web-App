(function () {
  "use strict";

  var APP = window.APP;
  APP.pages = APP.pages || {};
  APP.pages.visuals = {};

  APP.pages.visuals.profiles = {
    line: {
      topics: [
        ["monthly_spending_pace", "Spending pace this month vs. budget"],
        ["year_over_year_spending", "Spending this year vs. last year"],
        ["savings_rate_trend", "Savings rate (% of income)"],
        ["debt_balance_trend", "Debt balances over time"],
        ["debt_strategy_comparison", "Debt payoff: avalanche vs. snowball"],
        ["income_trend", "Income trend"],
        ["operating_spending_trend", "Operating-spending trend"],
        ["total_outflow_trend", "Total cash-outflow trend"],
        ["net_cash_flow_trend", "Net-cash-flow trend"],
        ["savings_contribution_trend", "Savings-contribution trend"],
        ["savings_balance_trend", "Savings-fund balance growth"]
      ],
      timelines: [
        ["daily_selected_month", "Daily view for selected month"],
        ["calendar_year_monthly", "Month-by-month for selected year"],
        ["rolling_3_months", "Rolling 3 months"],
        ["rolling_6_months", "Rolling 6 months"],
        ["rolling_12_months", "Rolling 12 months"]
      ],
      categories: "multiple"
    },

    bar: {
      topics: [
        ["category_budget_status", "Budget vs. actual by category"],
        ["category_totals", "Savings and expenses per category (totals and averages)"],
        ["savings_contribution_vs_goal", "Savings contributions vs. monthly goal"],
        ["savings_saved_vs_spent", "Savings: what was saved vs. spent"],
        ["debt_payoff_timeline", "Estimated payoff date by debt"],
        ["income_vs_outflow", "Income versus cash outflow"],
        ["monthly_totals", "Monthly totals"],
        ["operating_category_comparison", "Operating spending by category"],
        ["savings_fund_comparison", "Savings contributions by fund"],
        ["debt_category_comparison", "Debt payments by category"]
      ],
      timelines: [
        ["daily_selected_month", "Daily view for selected month"],
        ["selected_month", "Selected reporting month"],
        ["calendar_year_monthly", "Month-by-month for selected year"],
        ["rolling_3_months", "Rolling 3 months"],
        ["rolling_6_months", "Rolling 6 months"],
        ["rolling_12_months", "Rolling 12 months"]
      ],
      categories: "multiple"
    },

    pie: {
      topics: [
        ["operating_category_allocation", "Operating spending allocation"],
        ["savings_fund_allocation", "Savings allocation by fund"],
        ["debt_payment_allocation", "Debt-payment allocation"],
        ["total_outflow_allocation", "Total cash-outflow allocation"]
      ],
      timelines: [
        ["selected_month", "Selected reporting month"],
        ["rolling_3_months", "Rolling 3 months"],
        ["rolling_6_months", "Rolling 6 months"],
        ["rolling_12_months", "Rolling 12 months"],
        ["calendar_year_monthly", "Selected calendar year"]
      ],
      categories: "multiple"
    },

    doughnut: {
      topics: [
        ["operating_category_allocation", "Operating spending allocation"],
        ["savings_fund_allocation", "Savings allocation by fund"],
        ["debt_payment_allocation", "Debt-payment allocation"],
        ["total_outflow_allocation", "Total cash-outflow allocation"]
      ],
      timelines: [
        ["selected_month", "Selected reporting month"],
        ["rolling_3_months", "Rolling 3 months"],
        ["rolling_6_months", "Rolling 6 months"],
        ["rolling_12_months", "Rolling 12 months"],
        ["calendar_year_monthly", "Selected calendar year"]
      ],
      categories: "multiple"
    },

    stackedBar: {
      topics: [
        ["operating_category_stacked", "Operating spending categories by month"],
        ["savings_fund_stacked", "Savings-fund contributions by month"],
        ["cash_outflow_stacked", "Cash-outflow allocation by month"],
        ["debt_interest_vs_principal", "Debt payments: interest vs. principal"]
      ],
      timelines: [
        ["calendar_year_monthly", "Month-by-month for selected year"],
        ["rolling_3_months", "Rolling 3 months"],
        ["rolling_6_months", "Rolling 6 months"],
        ["rolling_12_months", "Rolling 12 months"]
      ],
      categories: "multiple"
    },

    area: {
      topics: [
        ["monthly_spending_pace", "Spending pace this month vs. budget"],
        ["year_over_year_spending", "Spending this year vs. last year"],
        ["savings_rate_trend", "Savings rate (% of income)"],
        ["debt_balance_trend", "Debt balances over time"],
        ["income_trend", "Income trend"],
        ["operating_spending_trend", "Operating-spending trend"],
        ["net_cash_flow_trend", "Net-cash-flow trend"],
        ["savings_contribution_trend", "Savings-contribution trend"],
        ["cumulative_savings_growth", "Cumulative savings growth"],
        ["cumulative_operating_spending", "Cumulative operating spending"]
      ],
      timelines: [
        ["daily_selected_month", "Daily view for selected month"],
        ["calendar_year_monthly", "Month-by-month for selected year"],
        ["rolling_3_months", "Rolling 3 months"],
        ["rolling_6_months", "Rolling 6 months"],
        ["rolling_12_months", "Rolling 12 months"]
      ],
      categories: "multiple"
    },

    scatter: {
      topics: [
        ["transaction_amount_by_day", "Transaction amount by day"],
        ["transaction_amount_sequence", "Transaction amount by transaction sequence"],
        ["daily_spending_frequency", "Daily spending total versus transaction count"],
        ["category_transaction_patterns", "Category transaction patterns"]
      ],
      timelines: [
        ["daily_selected_month", "Selected reporting month"],
        ["rolling_3_months", "Rolling 3 months"],
        ["rolling_6_months", "Rolling 6 months"],
        ["rolling_12_months", "Rolling 12 months"]
      ],
      categories: "multiple"
    },

    heatmap: {
      topics: [
        ["operating_category_heatmap", "Operating spending by category and month"],
        ["savings_fund_heatmap", "Savings contributions by fund and month"],
        ["debt_category_heatmap", "Debt payments by category and month"]
      ],
      timelines: [
        ["rolling_6_months", "Last 6 months"],
        ["rolling_12_months", "Last 12 months"],
        ["calendar_year_monthly", "Selected calendar year"]
      ],
      categories: "multiple"
    },

    calendarHeatmap: {
      topics: [
        ["daily_operating_spending", "Daily operating spending"],
        ["daily_savings_contributions", "Daily savings contributions"],
        ["daily_cash_outflow", "Daily total cash outflow"],
        ["daily_income", "Daily income"]
      ],
      timelines: [
        ["daily_selected_month", "Selected reporting month"]
      ],
      categories: "multiple"
    },

    progress: {
      topics: [
        ["monthly_spending_vs_budget", "Spending vs. budget this month (spent and left)"],
        ["debt_total_paydown", "Total debt paid down"],
        ["monthly_budget_completion", "Planned budget vs. expected income"],
        ["savings_monthly_completion", "Savings-fund monthly contribution completion"],
        ["savings_eventual_completion", "Savings-fund eventual-goal completion"],
        ["savings_goal_completion", "Savings-goal completion"],
        ["debt_payoff_completion", "Debt payoff progress"]
      ],
      timelines: [
        ["selected_month", "Selected reporting month"],
        ["current_balance", "Current balance or progress"]
      ],
      categories: "single"
    },

    gauge: {
      topics: [
        ["monthly_spending_vs_budget", "Spending vs. budget this month (spent and left)"],
        ["debt_total_paydown", "Total debt paid down"],
        ["savings_fund_rings", "All savings funds: goal progress rings"],
        ["monthly_budget_completion", "Planned budget vs. expected income"],
        ["savings_monthly_completion", "Savings-fund monthly contribution completion"],
        ["savings_eventual_completion", "Savings-fund eventual-goal completion"],
        ["savings_goal_completion", "Savings-goal completion"],
        ["debt_payoff_completion", "Debt payoff progress"]
      ],
      timelines: [
        ["selected_month", "Selected reporting month"],
        ["current_balance", "Current balance or progress"]
      ],
      categories: "single"
    },

    waterfall: {
      topics: [
        ["income_to_net_cash_flow", "Income to net cash flow"],
        ["selected_category_cash_flow", "Income to selected operating categories"]
      ],
      timelines: [
        ["selected_month", "Selected reporting month"],
        ["rolling_3_months", "Rolling 3 months"],
        ["rolling_6_months", "Rolling 6 months"],
        ["calendar_year_monthly", "Selected calendar year"]
      ],
      categories: "multiple"
    },

    sankey: {
      topics: [
        ["income_allocation", "Income allocation"],
        ["selected_category_allocation", "Income allocation to selected categories"]
      ],
      timelines: [
        ["selected_month", "Selected reporting month"],
        ["rolling_3_months", "Rolling 3 months"],
        ["rolling_6_months", "Rolling 6 months"],
        ["calendar_year_monthly", "Selected calendar year"]
      ],
      categories: "multiple"
    }
  };

  APP.pages.visuals.topicLabel = function (visual) {
    var profile = APP.pages.visuals.profiles[visual.chartType];
    var match = profile && profile.topics.filter(function (topic) {
      return topic[0] === visual.topic;
    })[0];

    return match ? match[1] : String(visual.topic || "")
      .replace(/_/g, " ")
      .replace(/^\w/, function (letter) {
        return letter.toUpperCase();
      });
  };

  // Topics whose category requirement differs from their chart type's default:
  // "none" needs no category, "multiple" allows any number.
  APP.pages.visuals.topicCategories = {
    monthly_spending_vs_budget: "none",
    monthly_budget_completion: "none",
    debt_total_paydown: "none",
    debt_balance_trend: "none",
    debt_interest_vs_principal: "none",
    debt_payoff_timeline: "none",
    debt_strategy_comparison: "none",
    savings_rate_trend: "none",
    savings_fund_rings: "multiple"
  };

  APP.pages.visuals.categoryMode = function (chartType, topic) {
    return APP.pages.visuals.topicCategories[topic] ||
      APP.pages.visuals.profiles[chartType].categories;
  };

  // Built-in tabs. The preset only decides which recommended visuals a tab offers; names,
  // order and the tabs themselves are the user's to change.
  APP.pages.visuals.tabPresets = [
    ["overview", "Overview"],
    ["spending", "Spending"],
    ["savings", "Savings"],
    ["debt", "Debt"],
    ["trends", "Trends"]
  ];

  APP.pages.visuals.presetForVisual = function (visual) {
    var topic = visual.topic || "";

    if ([
      "monthly_spending_vs_budget",
      "monthly_budget_completion",
      "category_budget_status",
      "income_allocation",
      "selected_category_allocation",
      "income_to_net_cash_flow",
      "selected_category_cash_flow"
    ].indexOf(topic) !== -1) {
      return "overview";
    }

    if (/debt/.test(topic)) {
      return "debt";
    }

    if (/savings/.test(topic)) {
      return "savings";
    }

    if ([
      "income_trend",
      "net_cash_flow_trend",
      "total_outflow_trend",
      "income_vs_outflow",
      "monthly_totals",
      "year_over_year_spending"
    ].indexOf(topic) !== -1 || /rolling_12|calendar_year/.test(visual.timelineMode) &&
      /trend/.test(topic)) {
      return "trends";
    }

    return "spending";
  };

  APP.pages.visuals.tabs = function () {
    return APP.state.settings.dashboardTabs || [];
  };

  APP.pages.visuals.activeTab = function () {
    var tabs = APP.pages.visuals.tabs();

    return tabs.filter(function (tab) {
      return tab.id === APP.state.settings.activeDashboardTab;
    })[0] || tabs[0];
  };

  // Makes sure there is at least one tab, every visual sits on an existing tab, and the
  // active tab exists. Visuals without a tab go to the tab matching their topic.
  APP.pages.visuals.ensureTabs = function () {
    var settings = APP.state.settings;

    if (!Array.isArray(settings.dashboardTabs) || !settings.dashboardTabs.length) {
      settings.dashboardTabs = APP.pages.visuals.tabPresets.map(function (preset) {
        return { id: "tab_" + preset[0], name: preset[1], preset: preset[0] };
      });
    }

    var tabs = settings.dashboardTabs;
    var ids = tabs.map(function (tab) {
      return tab.id;
    });

    (settings.dashboardVisuals || []).forEach(function (visual) {
      if (ids.indexOf(visual.tabId) !== -1) {
        return;
      }

      var preset = APP.pages.visuals.presetForVisual(visual);
      var match = tabs.filter(function (tab) {
        return tab.preset === preset;
      })[0];

      visual.tabId = (match || tabs[0]).id;
    });

    if (ids.indexOf(settings.activeDashboardTab) === -1) {
      settings.activeDashboardTab = tabs[0].id;
    }

    // One time: put the Saved vs. Spent visual on the savings tab of existing dashboards.
    if (!settings.savingsInOutAdded && (settings.dashboardVisuals || []).length) {
      var home = tabs.filter(function (tab) {
        return tab.preset === "savings";
      })[0] || tabs[0];
      var has = settings.dashboardVisuals.some(function (visual) {
        return visual.topic === "savings_saved_vs_spent";
      });

      if (!has) {
        var added = APP.pages.visuals.recommendedVisuals("savings").filter(function (visual) {
          return visual.topic === "savings_saved_vs_spent";
        })[0];

        added.tabId = home.id;
        var firstOnTab = settings.dashboardVisuals.findIndex(function (visual) {
          return visual.tabId === home.id;
        });

        settings.dashboardVisuals.splice(firstOnTab === -1 ? settings.dashboardVisuals.length : firstOnTab + 1, 0, added);
      }

      settings.savingsInOutAdded = true;
    }
  };

  APP.pages.visuals.recommendedVisuals = function (preset) {
    function visual(title, chartType, topic, timelineMode, width, extra) {
      var item = {
        id: APP.utils.id("visual"),
        title: title,
        chartType: chartType,
        topic: topic,
        timelineMode: timelineMode,
        categoryScope: "all",
        categoryIds: [],
        displayMode: "currency",
        aggregationMode: "total",
        width: width,
        height: "normal",
        color: "#d95926",
        visible: true
      };

      Object.keys(extra || {}).forEach(function (name) {
        item[name] = extra[name];
      });

      return item;
    }

    var byCategory = { aggregationMode: "byCategory" };

    var layouts = {
      overview: [
        visual("Spending Budget This Month", "gauge", "monthly_spending_vs_budget", "selected_month", "normal"),
        visual("Budget by Category", "bar", "category_budget_status", "selected_month", "normal"),
        visual("Income Allocation", "sankey", "income_allocation", "selected_month", "wide", {
          aggregationMode: "byCategory",
          height: "tall"
        }),
        visual("Cash Flow This Month", "waterfall", "income_to_net_cash_flow", "selected_month", "wide")
      ],
      spending: [
        visual("Spending Pace", "area", "monthly_spending_pace", "daily_selected_month", "wide"),
        visual("Daily Spending", "calendarHeatmap", "daily_operating_spending", "daily_selected_month", "normal"),
        visual("Where the Money Went", "doughnut", "operating_category_allocation", "selected_month", "normal"),
        visual("Spending This Year", "stackedBar", "operating_category_stacked", "calendar_year_monthly", "wide"),
        visual("Category Heatmap", "heatmap", "operating_category_heatmap", "rolling_6_months", "wide")
      ],
      savings: [
        visual("Savings Goals", "gauge", "savings_fund_rings", "current_balance", "wide"),
        visual("Saved vs. Spent", "bar", "savings_saved_vs_spent", "rolling_6_months", "wide"),
        visual("Contributions vs. Goal", "bar", "savings_contribution_vs_goal", "selected_month", "normal"),
        visual("Savings Rate", "line", "savings_rate_trend", "rolling_12_months", "normal"),
        visual("Savings Balances", "line", "savings_balance_trend", "rolling_12_months", "wide", byCategory)
      ],
      debt: [
        visual("Debt Paid Down", "gauge", "debt_total_paydown", "current_balance", "normal"),
        visual("Payoff Dates", "bar", "debt_payoff_timeline", "selected_month", "normal"),
        visual("Avalanche vs. Snowball", "line", "debt_strategy_comparison", "rolling_12_months", "wide"),
        visual("Debt Balances", "line", "debt_balance_trend", "rolling_12_months", "normal", byCategory),
        visual("Interest vs. Principal", "stackedBar", "debt_interest_vs_principal", "rolling_12_months", "normal")
      ],
      trends: [
        visual("Category Totals", "bar", "category_totals", "rolling_12_months", "wide"),
        visual("Income vs. Outflow", "bar", "income_vs_outflow", "rolling_12_months", "wide"),
        visual("Net Cash Flow", "line", "net_cash_flow_trend", "rolling_12_months", "normal", { color: "#3987e5" }),
        visual("Spending by Category", "area", "operating_spending_trend", "rolling_12_months", "normal", byCategory),
        visual("This Year vs. Last Year", "line", "year_over_year_spending", "calendar_year_monthly", "wide")
      ]
    };

    return layouts[preset] || [];
  };

  APP.pages.visuals.defaultVisuals = function () {
    APP.pages.visuals.ensureTabs();

    return APP.pages.visuals.tabs().reduce(function (list, tab) {
      return list.concat(APP.pages.visuals.recommendedVisuals(tab.preset).map(function (visual) {
        visual.tabId = tab.id;
        return visual;
      }));
    }, []);
  };

  // Puts any recommended visual that a tab does not already have (same chart type, topic
  // and timeline) at the top of that tab, keeping everything else. Returns the number added.
  APP.pages.visuals.addRecommended = function (tabId) {
    var tab = APP.pages.visuals.tabs().filter(function (item) {
      return item.id === tabId;
    })[0];

    if (!tab) {
      return 0;
    }

    var existing = APP.state.settings.dashboardVisuals || [];
    var missing = APP.pages.visuals.recommendedVisuals(tab.preset).filter(function (candidate) {
      return !existing.some(function (visual) {
        return visual.tabId === tab.id &&
          visual.chartType === candidate.chartType &&
          visual.topic === candidate.topic &&
          visual.timelineMode === candidate.timelineMode;
      });
    }).map(function (visual) {
      visual.tabId = tab.id;
      return visual;
    });

    APP.state.settings.dashboardVisuals = missing.concat(existing);
    return missing.length;
  };

  APP.pages.visuals.optionList = function (items) {
    return items.map(function (item) {
      return {
        value: item[0],
        label: item[1]
      };
    });
  };

  // Topic areas, so the editor can ask "what about?" before "which chart?".
  APP.pages.visuals.areas = [
    ["spending", "Spending"],
    ["savings", "Savings"],
    ["debt", "Debt"],
    ["cashflow", "Income & cash flow"],
    ["budget", "Budget"],
    ["transactions", "Transactions"]
  ];

  APP.pages.visuals.areaOf = function (topic) {
    var value = String(topic || "");

    if (["monthly_spending_vs_budget", "monthly_budget_completion", "category_budget_status"]
      .indexOf(value) !== -1) {
      return "budget";
    }

    if (/debt/.test(value)) {
      return "debt";
    }

    if (/savings/.test(value)) {
      return "savings";
    }

    if (/^transaction_|daily_spending_frequency|category_transaction_patterns/.test(value)) {
      return "transactions";
    }

    if (/income|outflow|cash_flow|monthly_totals|category_totals|selected_category/.test(value)) {
      return "cashflow";
    }

    return "spending";
  };

  // Every topic once, with the chart types that can draw it, in profile order.
  APP.pages.visuals.topicCatalog = function () {
    var byTopic = {};
    var order = [];

    Object.keys(APP.pages.visuals.profiles).forEach(function (chartType) {
      APP.pages.visuals.profiles[chartType].topics.forEach(function (item) {
        if (!byTopic[item[0]]) {
          byTopic[item[0]] = { id: item[0], label: item[1], area: APP.pages.visuals.areaOf(item[0]), chartTypes: [] };
          order.push(item[0]);
        }

        byTopic[item[0]].chartTypes.push(chartType);
      });
    });

    return order.map(function (id) {
      return byTopic[id];
    });
  };

  APP.pages.visuals.chartLabels = {
    line: "Line graph",
    bar: "Bar chart",
    pie: "Pie chart",
    doughnut: "Donut chart",
    stackedBar: "Stacked bar chart",
    area: "Area chart",
    scatter: "Scatter plot",
    heatmap: "Heatmap",
    calendarHeatmap: "Calendar heatmap",
    progress: "Progress bar",
    gauge: "Gauge",
    waterfall: "Waterfall chart",
    sankey: "Sankey diagram"
  };

  // Which categories a topic can use: savings topics list funds, debt topics list debt
  // categories, spending topics list spending categories, the rest list everything.
  APP.pages.visuals.categoryFilter = function (topic) {
    var area = APP.pages.visuals.areaOf(topic);

    if (area === "savings") {
      return { title: "savings funds", test: function (category) { return category.isSavingsFund; } };
    }

    if (area === "debt") {
      return { title: "debt categories", test: function (category) { return category.isDebtCategory; } };
    }

    if (area === "spending" || area === "budget") {
      return {
        title: "spending categories",
        test: function (category) { return !category.isSavingsFund; }
      };
    }

    return { title: "categories", test: function () { return true; } };
  };

  APP.pages.visuals.categoryChecklist = function (selectedIds) {
    var container = APP.dom.el("div", "category-checklist");
    var selected = selectedIds || [];

    container.appendChild(APP.ui.filterBox("Find a category…", function () {
      return Array.prototype.slice.call(container.querySelectorAll(".category-option:not(.is-off)"));
    }));

    APP.state.categories
      .filter(function (category) {
        return !category.archived;
      })
      .slice()
      .sort(function (a, b) {
        return a.name.localeCompare(b.name);
      })
      .forEach(function (category) {
        var label = APP.dom.el("label", "category-option");
        var checkbox = APP.dom.el("input");

        checkbox.type = "checkbox";
        checkbox.value = category.id;
        checkbox.checked = selected.indexOf(category.id) !== -1;

        label.appendChild(checkbox);
        label.appendChild(APP.dom.el("span", "", category.name));
        container.appendChild(label);
      });

    return container;
  };

  // Shows only the checklist entries that fit the topic.
  APP.pages.visuals.filterChecklist = function (checklist, topic) {
    var filter = APP.pages.visuals.categoryFilter(topic);
    var byId = APP.model.categories().byId;

    Array.prototype.slice.call(checklist.querySelectorAll(".category-option")).forEach(function (label) {
      var box = label.querySelector("input");
      var fits = filter.test(byId[box.value] || {});

      label.classList.toggle("is-off", !fits);
      label.hidden = !fits;

      if (!fits) {
        box.checked = false;
      }
    });

    return filter;
  };

  APP.pages.visuals.checkedCategoryIds = function (checklist) {
    return Array.prototype.slice.call(
      checklist.querySelectorAll(".category-option:not(.is-off) input[type='checkbox']:checked")
    ).map(function (checkbox) {
      return checkbox.value;
    });
  };

  APP.pages.visuals.openModal = function (visualId) {
    var existing = APP.state.settings.dashboardVisuals.filter(function (visual) {
      return visual.id === visualId;
    })[0];

    APP.pages.visuals.ensureTabs();

    var activeTab = APP.pages.visuals.activeTab();
    var presetArea = { spending: "spending", savings: "savings", debt: "debt", trends: "cashflow", overview: "budget" };
    var catalog = APP.pages.visuals.topicCatalog();
    var startArea = presetArea[activeTab.preset] || "spending";
    var startTopic = catalog.filter(function (item) {
      return item.area === startArea;
    })[0];

    var visual = existing || {
      tabId: activeTab.id,
      title: startTopic ? startTopic.label : "New Dashboard Visual",
      chartType: startTopic ? startTopic.chartTypes[0] : "line",
      topic: startTopic ? startTopic.id : "income_trend",
      timelineMode: "rolling_6_months",
      categoryScope: "all",
      categoryIds: [],
      width: "normal",
      height: "normal",
      color: "#60a5fa",
      visible: true
    };

    var form = APP.dom.el("form", "form-grid visual-editor");
    var area = APP.pages.visuals.areaOf(visual.topic);
    // When you pick a different topic, the title follows it unless you've typed one.
    var titleTouched = false;

    var areaField = APP.dom.el("div", "form-field full");
    var areaChips = APP.dom.el("div", "category-chips visual-area-chips");

    areaField.appendChild(APP.dom.el("span", "", "About"));
    areaField.appendChild(areaChips);

    var topic = APP.ui.field("What would you like to see?", "topic", "select", visual.topic, { options: [], full: true });
    var chartType = APP.ui.field("Chart type", "chartType", "select", visual.chartType, { options: [] });
    var timeline = APP.ui.field("Time period", "timeline", "select", visual.timelineMode, { options: [] });
    var topicHint = APP.dom.el("p", "field-hint full");

    var scope = APP.ui.field("Categories", "scope", "select", visual.categoryScope, {
      options: [
        { value: "all", label: "All that apply" },
        { value: "selected", label: "Only ones I pick" }
      ]
    });

    var title = APP.ui.field("Title", "title", "text", visual.title, { required: true, full: true });
    var tab = APP.ui.field("Dashboard tab", "tab", "select", visual.tabId, {
      options: APP.pages.visuals.tabs().map(function (item) {
        return { value: item.id, label: item.name };
      })
    });
    var width = APP.ui.field("Width", "width", "select", visual.width, {
      options: [
        { value: "normal", label: "Standard" },
        { value: "wide", label: "Wide" }
      ]
    });
    var color = APP.ui.field("Color", "color", "color", visual.color);

    var checklistLabel = APP.dom.el("div", "form-field full");
    var checklistTitle = APP.dom.el("span", "", "Pick categories");
    var checklist = APP.pages.visuals.categoryChecklist(visual.categoryIds);

    checklistLabel.appendChild(checklistTitle);
    checklistLabel.appendChild(checklist);

    title.input.addEventListener("input", function () {
      titleTouched = true;
    });

    function replaceSelectOptions(field, options, selectedValue) {
      field.input.replaceChildren();

      options.forEach(function (optionData) {
        var option = APP.dom.el("option", "", optionData.label);
        option.value = optionData.value;
        option.selected = optionData.value === selectedValue;
        field.input.appendChild(option);
      });

      if (!field.input.value && options.length) {
        field.input.value = options[0].value;
      }
    }

    function currentTopic() {
      return catalog.filter(function (item) {
        return item.id === topic.input.value;
      })[0];
    }

    function paintAreas() {
      areaChips.replaceChildren();

      APP.pages.visuals.areas.forEach(function (item) {
        var count = catalog.filter(function (entry) {
          return entry.area === item[0];
        }).length;
        var chip = APP.dom.el("button", "category-chip" + (item[0] === area ? " active" : ""), item[1]);

        if (!count) {
          return;
        }

        chip.type = "button";
        chip.setAttribute("aria-pressed", item[0] === area ? "true" : "false");
        chip.addEventListener("click", function () {
          area = item[0];
          paintAreas();
          updateTopics();
        });
        areaChips.appendChild(chip);
      });
    }

    function updateTopics(keep) {
      var topics = catalog.filter(function (item) {
        return item.area === area;
      });
      var wanted = keep ? visual.topic : topic.input.value;
      var valid = topics.some(function (item) {
        return item.id === wanted;
      });

      replaceSelectOptions(topic, topics.map(function (item) {
        return { value: item.id, label: item.label };
      }), valid ? wanted : topics[0].id);

      updateChartTypes(keep);
    }

    function updateChartTypes(keep) {
      var entry = currentTopic();
      var wanted = keep ? visual.chartType : chartType.input.value;
      var types = entry ? entry.chartTypes : ["line"];

      replaceSelectOptions(chartType, types.map(function (type) {
        return { value: type, label: APP.pages.visuals.chartLabels[type] || type };
      }), types.indexOf(wanted) !== -1 ? wanted : types[0]);

      chartType.root.hidden = types.length < 2;
      topicHint.textContent = types.length < 2 ?
        "Shown as a " + (APP.pages.visuals.chartLabels[types[0]] || types[0]).toLowerCase() + "." :
        "";
      topicHint.hidden = !topicHint.textContent;

      if (!keep && !titleTouched && entry) {
        title.input.value = entry.label;
      }

      updateTimelines(keep);
    }

    function updateTimelines(keep) {
      var profile = APP.pages.visuals.profiles[chartType.input.value];
      var wanted = keep ? visual.timelineMode : timeline.input.value;
      var valid = profile.timelines.some(function (item) {
        return item[0] === wanted;
      });

      replaceSelectOptions(timeline, APP.pages.visuals.optionList(profile.timelines),
        valid ? wanted : profile.timelines[0][0]);
      timeline.root.hidden = profile.timelines.length < 2;
      updateCategoryFields();
    }

    function updateCategoryFields() {
      var mode = APP.pages.visuals.categoryMode(chartType.input.value, topic.input.value);
      var filter = APP.pages.visuals.filterChecklist(checklist, topic.input.value);

      scope.input.options[0].textContent = "All " + filter.title;
      scope.input.options[1].textContent = "Only the " + filter.title + " I pick";

      if (mode === "none") {
        scope.root.hidden = true;
        checklistLabel.hidden = true;
      } else if (mode === "single") {
        scope.root.hidden = true;
        checklistLabel.hidden = false;
        checklistTitle.textContent = "Pick one of your " + filter.title;
      } else {
        scope.root.hidden = false;
        checklistLabel.hidden = scope.input.value !== "selected";
        checklistTitle.textContent = "Pick " + filter.title;
      }
    }

    topic.input.addEventListener("change", function () {
      updateChartTypes();
    });
    chartType.input.addEventListener("change", function () {
      updateTimelines();
    });
    scope.input.addEventListener("change", updateCategoryFields);

    form.appendChild(APP.ui.formSection("What to show", [areaField, topic, chartType, topicHint]));
    form.appendChild(APP.ui.formSection("Time and categories", [timeline, scope, checklistLabel]));
    form.appendChild(APP.ui.formSection("Where and how it looks", [title, tab, width, color]));

    paintAreas();
    updateTopics(true);

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var mode = APP.pages.visuals.categoryMode(chartType.input.value, topic.input.value);
      var selectedIds = APP.pages.visuals.checkedCategoryIds(checklist);
      var categoryScope = mode === "none" ?
        "all" :
        mode === "single" ?
          "selected" :
          scope.input.value;

      if (mode === "single" && selectedIds.length > 1) {
        APP.dom.toast(
          "Choose only one category, savings fund, goal, or debt for this visual.",
          "danger"
        );
        return;
      }

      if (categoryScope === "selected" && !selectedIds.length) {
        APP.dom.toast(
          "Pick at least one, or choose All.",
          "danger"
        );
        return;
      }

      // Start from the existing visual so settings this form doesn't show (height,
      // By Category, Currency/Percent) survive an edit.
      var record = {};

      Object.keys(existing || {}).forEach(function (name) {
        record[name] = existing[name];
      });

      record.id = existing ? existing.id : APP.utils.id("visual");
      record.title = APP.utils.text(title.input.value);
      record.chartType = chartType.input.value;
      record.topic = topic.input.value;
      record.timelineMode = timeline.input.value;
      record.tabId = tab.input.value;
      record.categoryScope = categoryScope;
      record.categoryIds = categoryScope === "selected" ? selectedIds : [];
      record.width = width.input.value;
      record.color = color.input.value || "#60a5fa";
      record.visible = existing ? existing.visible : true;
      record.height = record.height || "normal";
      record.displayMode = record.displayMode || "currency";
      record.aggregationMode = record.aggregationMode || "total";

      if (existing) {
        delete APP.controller.visualRuntime[record.id];
      }

      if (existing) {
        APP.state.settings.dashboardVisuals =
          APP.state.settings.dashboardVisuals.map(function (item) {
            return item.id === record.id ? record : item;
          });
      } else {
        APP.state.settings.dashboardVisuals.push(record);
      }

      // Show the tab the visual was saved to.
      APP.state.settings.activeDashboardTab = record.tabId;

      APP.ui.closeModal();
      APP.controller.commit();
    });

    var actions = APP.dom.el("div", "modal-actions full");
    var cancel = APP.ui.button("Cancel");
    var save = APP.ui.button(
      existing ? "Save visual" : "Add visual",
      "button-primary"
    );

    save.type = "submit";
    cancel.addEventListener("click", APP.ui.closeModal);

    actions.appendChild(cancel);
    actions.appendChild(save);
    form.appendChild(actions);

    APP.ui.modal(
      existing ? "Edit dashboard visual" : "Add a dashboard visual",
      form,
      { size: "sheet" }
    );
  };

  APP.pages.visuals.render = function () {
    var root = APP.dom.refs.pages.visuals;
    var controls = APP.dom.el("div", "button-row");
    var add = APP.ui.button("+ Add visual", "button-primary");
    var restore = APP.ui.button("Restore defaults");

    APP.dom.clear(root);

    add.addEventListener("click", function () {
      APP.pages.visuals.openModal();
    });

    restore.addEventListener("click", function () {
      APP.state.settings.dashboardVisuals =
        APP.pages.visuals.defaultVisuals();

      APP.controller.commit();
    });

    controls.appendChild(add);
    controls.appendChild(restore);

    root.appendChild(APP.ui.panelHeader(
      "Dashboard visual designer",
      "Choose a chart type first. Available topics, timeline views, and category controls adjust automatically.",
      controls
    ));

    APP.state.settings.dashboardVisuals.forEach(function (visual) {
      var card = APP.dom.el("article", "fund-card");
      var actions = APP.dom.el("div", "button-row");
      var edit = APP.ui.button("Edit");
      var toggle = APP.ui.button(visual.visible ? "Hide" : "Show");
      var remove = APP.ui.button("Remove");

      card.appendChild(APP.dom.el("h3", "", visual.title));

      card.appendChild(APP.dom.el(
        "p",
        "muted",
        visual.chartType +
        " · " +
        visual.topic.replace(/_/g, " ") +
        " · " +
        visual.timelineMode.replace(/_/g, " ")
      ));

      card.appendChild(APP.dom.el(
        "p",
        "muted",
        visual.categoryScope === "all" ?
          "All relevant categories" :
          visual.categoryIds.length + " selected category item(s)"
      ));

      edit.addEventListener("click", function () {
        APP.pages.visuals.openModal(visual.id);
      });

      toggle.addEventListener("click", function () {
        visual.visible = !visual.visible;
        APP.controller.commit();
      });

      remove.addEventListener("click", function () {
        APP.state.settings.dashboardVisuals =
          APP.state.settings.dashboardVisuals.filter(function (item) {
            return item.id !== visual.id;
          });

        APP.controller.commit();
      });

      actions.appendChild(edit);
      actions.appendChild(toggle);
      actions.appendChild(remove);

      card.appendChild(actions);
      root.appendChild(card);
    });

    if (!APP.state.settings.dashboardVisuals.length) {
      root.appendChild(APP.ui.empty(
        "No dashboard visuals are configured. Add one or restore the defaults."
      ));
    }
  };
}());