/**
 * Inner Health Consultation Hub — Recommended Products for Disorders (45 Conditions)
 * Grouped by health category for easier browsing & shopping.
 */
const DISORDER_GROUPS = [
  "Heart & Circulation",
  "Immunity & Infections",
  "Brain, Nerves & Sleep",
  "Digestive, Liver & Detox",
  "Respiratory & Lungs",
  "Joints, Bones & Pain",
  "Kidney & Urinary",
  "Men's Health",
  "Women's & Hormonal Health",
  "Weight & Metabolism",
  "Children & Nutrition"
];

const DISORDERS_GUIDE = [
  { id: "inflammation", group: "Immunity & Infections", disorder: "Inflammation", items: ["Garlic Oil Capsule", "Aloe Vera Plus Capsule", "Kuding Plus Tea", "Propolis Plus Capsule", "Vitamin C Tablet", "Protein Powder"] },
  { id: "insomnia", group: "Brain, Nerves & Sleep", disorder: "Insomnia", items: ["iShine Capsule", "Compound Marrow Powder", "Calcium Capsule", "Pine Pollen Tea", "Ginkgo Biloba Capsule"] },
  { id: "jaundice", group: "Digestive, Liver & Detox", disorder: "Jaundice", items: ["Hepatsure Capsule", "Lipid Care Tea", "Multi-Vitamin Tablet", "Spirulina Plus Capsule"] },
  { id: "immunity-disorder", group: "Immunity & Infections", disorder: "Immunity Disorder", items: ["A-Power Capsule", "Ginseng RHS Capsule", "Cordyceps Plus Capsule", "Spirulina Plus Capsule", "Chitosan Capsule", "Vitamin C Tablet", "Super CoQ-10 Capsule", "BlueBurry Enzyme Tablets"] },
  { id: "kidney-disorders", group: "Kidney & Urinary", disorder: "Kidney Disorders", items: ["Cordyceps Plus Capsule", "Vigueur / Vig-Power Capsule", "Kidney Tonifying Capsule (Men & Women)"] },
  { id: "liver-disorders", group: "Digestive, Liver & Detox", disorder: "Liver Disorders", items: ["Hepatsure Capsule", "Lipid Care Tea", "Multi-Vitamin Tablet", "Spirulina Plus Capsule"] },
  { id: "lung-disorders", group: "Respiratory & Lungs", disorder: "Lung Disorders", items: ["Ganoderma Plus Capsule", "Cordyceps Plus Capsule", "Garlic Oil Capsule", "Clear Lung Tea"] },
  { id: "leukemia", group: "Immunity & Infections", disorder: "Leukemia", items: ["Ginseng RHS Capsule", "Ganoderma Plus Capsule", "Cordyceps Plus Capsule", "A-Power Capsule", "Compound Marrow Powder"] },
  { id: "libido-men", group: "Men's Health", disorder: "Libido (Men)", items: ["Vigueur / Vig-Power Capsule", "Kidney Tonifying Capsule (Men)", "Zinc Tablet"] },
  { id: "libido-women", group: "Women's & Hormonal Health", disorder: "Libido (Women)", items: ["Kidney Tonifying Capsule (Women)", "Soy Power Capsule"] },
  { id: "malaria", group: "Immunity & Infections", disorder: "Malaria", items: ["A-Power Capsule", "Ganoderma Plus Capsule"] },
  { id: "migraine", group: "Heart & Circulation", disorder: "Migraine", items: ["Kuding Plus Tea", "iShine Capsule", "Danshen Combo / Cardio Power Capsule"] },
  { id: "muscle-pain", group: "Joints, Bones & Pain", disorder: "Muscle Pain", items: ["Compound Marrow Powder", "Calcium Capsule", "Ginseng RHS Capsule", "Bone Care Plaster"] },
  { id: "memory-loss", group: "Brain, Nerves & Sleep", disorder: "Memory Loss", items: ["Ginkgo Biloba Capsule", "Lecithin Capsule", "Multi-Vitamin Tablet", "Deep Sea Fish Oil Capsule", "Compound Marrow Powder"] },
  { id: "menopause", group: "Women's & Hormonal Health", disorder: "Menopause", items: ["Soy Power Capsule", "Compound Marrow Powder", "Calcium Capsule", "iShine Capsule", "Kidney Tonifying Capsule (Women)"] },
  { id: "multivitamins-minerals", group: "Children & Nutrition", disorder: "Multivitamins/Minerals", items: ["Propolis Plus Capsule", "Multi-Vitamin Tablet", "Calcium Capsule", "Spirulina Plus Capsule", "Pine Pollen Tea"] },
  { id: "nerve-disorders", group: "Brain, Nerves & Sleep", disorder: "Nerve Disorders", items: ["Lecithin Capsule", "Ginkgo Biloba Capsule", "Deep Sea Fish Oil Capsule", "iShine Capsule"] },
  { id: "oedema", group: "Digestive, Liver & Detox", disorder: "Oedema", items: ["In-Cleansing Tea", "Cordyceps Plus Capsule"] },
  { id: "osteoporosis", group: "Joints, Bones & Pain", disorder: "Osteoporosis", items: ["Compound Marrow Powder", "Calcium Capsule", "Multi-Vitamin Tablet", "Soy Power Capsule", "Cordyceps Plus Capsule"] },
  { id: "obesity", group: "Weight & Metabolism", disorder: "Obesity", items: ["Slimming Capsule", "Pro-Slim Tea", "Lipid Care Tea"] },
  { id: "pain-neck-back-leg", group: "Joints, Bones & Pain", disorder: "Pain (neck/back/leg)", items: ["Aloe Vera Plus Capsule", "Bone Care Plaster", "Detoxin Pad"] },
  { id: "parkinson-s-disease", group: "Brain, Nerves & Sleep", disorder: "Parkinson's Disease", items: ["Ginkgo Biloba Capsule", "Aloe Vera Plus Capsule", "Multi-Vitamin Tablet", "iShine Capsule"] },
  { id: "period-pains", group: "Women's & Hormonal Health", disorder: "Period Pains", items: ["Soy Power Capsule", "Calcium Capsule", "Aloe Vera Plus Capsule"] },
  { id: "piles", group: "Digestive, Liver & Detox", disorder: "Piles", items: ["Kuding Plus Tea", "Aloe Vera Plus Capsule", "In-Cleansing Tea"] },
  { id: "pneumonia", group: "Respiratory & Lungs", disorder: "Pneumonia", items: ["Ganoderma Plus Capsule", "Cordyceps Plus Capsule", "Aloe Vera Plus Capsule", "Garlic Oil Capsule", "Clear Lung Tea"] },
  { id: "pregnancy", group: "Women's & Hormonal Health", disorder: "Pregnancy", items: ["Compound Marrow Powder", "Lecithin Capsule", "Multi-Vitamin Tablet", "Protein Powder", "BlueBurry Enzyme / Drink"] },
  { id: "prostate-disorders", group: "Men's Health", disorder: "Prostate Disorders", items: ["Vigueur / Vig-Power Capsule", "Prostacare Capsule", "Multi-Vitamin Tablet"] },
  { id: "renal-disorders", group: "Kidney & Urinary", disorder: "Renal Disorders", items: ["Cordyceps Plus Capsule", "Vigueur / Vig-Power Capsule", "Kidney Tonifying Capsule"] },
  { id: "rheumatism", group: "Joints, Bones & Pain", disorder: "Rheumatism", items: ["A-Power Capsule", "Arthropower Capsule", "Deep Sea Fish Oil Capsule"] },
  { id: "rickets", group: "Children & Nutrition", disorder: "Rickets", items: ["Multi-Vitamin / Calcium Tablet For Children", "Compound Marrow Powder", "Compound Calcium Children"] },
  { id: "sinusitis", group: "Respiratory & Lungs", disorder: "Sinusitis", items: ["Propolis Plus Capsule", "Garlic Oil Capsule", "Aloe Vera Plus Capsule", "A-Power Capsule"] },
  { id: "shingles", group: "Immunity & Infections", disorder: "Shingles", items: ["Aloe Vera Plus Capsule", "Garlic Oil Capsule", "Kuding Plus Tea", "Hepatsure Capsule"] },
  { id: "sperm-count", group: "Men's Health", disorder: "Sperm Count", items: ["Vigueur / Vig-Power Capsule", "Zinc Tablet"] },
  { id: "stress", group: "Brain, Nerves & Sleep", disorder: "Stress", items: ["Ginseng RHS Capsule", "iShine Capsule", "Lecithin Capsule", "Anxiety & Stress Relief Capsule"] },
  { id: "stroke", group: "Heart & Circulation", disorder: "Stroke", items: ["Danshen Combo / Cardio Power Capsule", "Lipid Care Tea", "Deep Sea Fish Oil Capsule", "Super CoQ-10 Capsule", "Ginkgo Biloba Capsule"] },
  { id: "tb", group: "Respiratory & Lungs", disorder: "TB", items: ["Cordyceps Plus Capsule", "Garlic Oil Capsule", "Ganoderma Plus Capsule", "A-Power Capsule", "Multi-Vitamin Tablet"] },
  { id: "thromboembolism", group: "Heart & Circulation", disorder: "Thromboembolism", items: ["Danshen Combo / Cardio Power Capsule", "Deep Sea Fish Oil Capsule", "Lipid Care Tea", "Super CoQ-10 Capsule"] },
  { id: "tumour", group: "Immunity & Infections", disorder: "Tumour", items: ["Ganoderma Plus Capsule", "A-Power Capsule", "Chitosan Capsule", "Breast Care Tea / Capsule"] },
  { id: "ulcers", group: "Digestive, Liver & Detox", disorder: "Ulcers", items: ["Chitosan Capsule", "Spirulina Plus Capsule", "Propolis Plus Capsule", "Aloe Vera Plus Capsule"] },
  { id: "varicose-veins", group: "Heart & Circulation", disorder: "Varicose Veins", items: ["Danshen Combo / Cardio Power Capsule", "Multi-Vitamin Tablet", "Super CoQ-10 Capsule", "Garlic Oil Capsule"] },
  { id: "wounds", group: "Immunity & Infections", disorder: "Wounds", items: ["Zinc Tablet", "Spirulina Plus Capsule", "Multi-Vitamin Tablet", "Chitosan Capsule"] },
  { id: "weight-control", group: "Weight & Metabolism", disorder: "Weight Control", items: ["Slimming Capsule", "Pro-Slim Tea", "Super Nutrition Formula", "In-Cleansing Tea", "Chitosan Capsule"] },
  { id: "enzymes", group: "Digestive, Liver & Detox", disorder: "Enzymes", items: ["BlueBurry Enzyme Tablets / Sachets", "BlueBurry Enzyme Tablets"] },
  { id: "worms-parasites", group: "Digestive, Liver & Detox", disorder: "Worms & Parasites", items: ["Parashield Formula", "Spirulina Plus Capsule", "Multi-Vitamin Tablet"] },
  { id: "breast-disorder", group: "Women's & Hormonal Health", disorder: "Breast Disorder", items: ["Breast Care Tea / Capsule", "Breast Care Capsule"] }
];

let activeDisorderGroup = "Heart & Circulation";

function renderDisorderGroupFilters(containerId, onSelectProduct) {
  var filterBar = document.getElementById("disorderGroupFilters");
  if (!filterBar) return;

  var pills = ["all"].concat(DISORDER_GROUPS).map(function (grp) {
    var label = grp === "all" ? "All Conditions (" + DISORDERS_GUIDE.length + ")" : grp;
    var activeClass = activeDisorderGroup === grp ? " active" : "";
    return "<button type=\"button\" class=\"disorder-group-pill" + activeClass + "\" data-group=\"" + grp + "\">" + label + "</button>";
  }).join("");

  filterBar.innerHTML = pills;
  filterBar.querySelectorAll(".disorder-group-pill").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeDisorderGroup = btn.getAttribute("data-group") || "all";
      renderDisorderGroupFilters(containerId, onSelectProduct);
      renderDisordersByNeed(containerId, onSelectProduct);
    });
  });
}

function renderDisorderCard(entry) {
  var chips = entry.items.map(function (name) {
    var token = name.split(" ")[0].toLowerCase();
    return "<button type=\"button\" class=\"remedy-chip\" data-search=\"" + token + "\" data-name=\"" + name + "\">" + name + "</button>";
  }).join("");
  return "<div class=\"disorder-card\">" +
    "<div class=\"disorder-card-header\"><h4 class=\"disorder-title\">" + entry.disorder + "</h4><span class=\"disorder-count\">" + entry.items.length + " recommended</span></div>" +
    "<div class=\"disorder-remedies\">" + chips + "</div>" +
    "</div>";
}

function renderDisordersByNeed(containerId, onSelectProduct) {
  var container = document.getElementById(containerId);
  if (!container) return;

  var input = document.getElementById("disorderSearchInput");
  if (input && !input.dataset.bound) {
    input.dataset.bound = "1";
    input.addEventListener("input", function () {
      renderDisordersByNeed(containerId, onSelectProduct);
    });
  }

  renderDisorderGroupFilters(containerId, onSelectProduct);

  var q = (input ? input.value : "").trim().toLowerCase();
  var filtered = DISORDERS_GUIDE.filter(function (entry) {
    var matchesGroup = activeDisorderGroup === "all" || entry.group === activeDisorderGroup;
    if (!matchesGroup) return false;
    if (!q) return true;
    return entry.disorder.toLowerCase().indexOf(q) !== -1 ||
      entry.group.toLowerCase().indexOf(q) !== -1 ||
      entry.items.join(" ").toLowerCase().indexOf(q) !== -1;
  });

  if (!filtered.length) {
    container.innerHTML = "<p style=\"padding:1rem;color:#4A606A;\">No matching disorder or remedy found.</p>";
    return;
  }

  if (activeDisorderGroup === "all" && !q) {
    var groupedHtml = DISORDER_GROUPS.map(function (grp) {
      var items = filtered.filter(function (e) { return e.group === grp; });
      if (!items.length) return "";
      return "<div class=\"disorder-group-block\">" +
        "<h3 class=\"disorder-group-heading\">" + grp + " <span class=\"disorder-group-count\">(" + items.length + ")</span></h3>" +
        "<div class=\"disorders-grid\">" + items.map(renderDisorderCard).join("") + "</div>" +
        "</div>";
    }).join("");
    container.innerHTML = groupedHtml;
  } else {
    container.innerHTML = "<div class=\"disorders-grid\">" + filtered.map(renderDisorderCard).join("") + "</div>";
  }

  container.querySelectorAll(".remedy-chip").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var kw = btn.getAttribute("data-search") || "";
      var name = btn.getAttribute("data-name") || "";
      if (typeof onSelectProduct === "function") {
        onSelectProduct(kw, name);
      } else {
        var searchBox = document.getElementById("catalogSearchInput");
        if (searchBox) {
          searchBox.value = kw;
          searchBox.dispatchEvent(new Event("input", { bubbles: true }));
          var sec = document.getElementById("catalogSection") || document.getElementById("catalog");
          if (sec) sec.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });
}
