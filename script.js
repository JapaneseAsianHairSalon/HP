// ======================================
// Hair AI Assistant
// ======================================

const NOTION_WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbzdz9czr5RFn9bvFe5WgjXp2d-8hOt5L7YwR_rmTtoDmlfs06P4F0r8CkIv7xjiBcZT/exec";

const GOOGLE_MAPS_URL =
  "https://maps.app.goo.gl/bkUVs625iqfYiziw6?g_st=ac";

const BOOKING_FORM_URL =
  "https://tally.so/r/wQqARA";

const pendingNotionRequests = {};


// ======================================
// Chat UI
// ======================================

const app = document.createElement("div");

app.className = "chat-container";

app.innerHTML = `
  <header class="chat-header">
    <h1>Hair AI Assistant</h1>
    <p>Your personal hair consultation assistant</p>
  </header>

  <main class="chat-messages" id="chatMessages">
    <div class="message bot-message">
      Hello! How can I help you today?
      Choose a topic below or type your question.
    </div>
  </main>

  <section class="chat-options" id="chatOptions"></section>

  <section id="bookingForm"
    style="display:none; width:100%;">

    <div style="
      display:flex;
      justify-content:space-between;
      align-items:center;
      padding:10px;
    ">
      <h3>Booking Request</h3>
      <button type="button" id="closeBooking">
        Close ✕
      </button>
    </div>

    <iframe
      src="${BOOKING_FORM_URL}"
      width="100%"
      height="650"
      frameborder="0"
      title="Booking Request"
      style="border:0; width:100%; border-radius:8px;">
    </iframe>
  </section>

  <form class="chat-input" id="chatForm">
    <input
      id="userInput"
      type="text"
      placeholder="Type your question..."
      autocomplete="off"
    />
    <button type="submit">Send</button>
  </form>
`;

document.body.innerHTML = "";
document.body.appendChild(app);


// ======================================
// DOM Elements
// ======================================

const messages = document.getElementById("chatMessages");
const form = document.getElementById("chatForm");
const input = document.getElementById("userInput");
const options = document.getElementById("chatOptions");

const bookingForm = document.getElementById("bookingForm");
const closeBooking = document.getElementById("closeBooking");


// ======================================
// Message Functions
// ======================================

function addMessage(text, type) {

  const message = document.createElement("div");

  message.className = `message ${type}-message`;
  message.textContent = text;

  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
}


function addLinkMessage(label, url) {

  const message = document.createElement("div");

  message.className = "message bot-message";

  const link = document.createElement("a");

  link.href = url;
  link.textContent = label;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  message.appendChild(link);
  messages.appendChild(message);

  messages.scrollTop = messages.scrollHeight;
}


// ======================================
// Button Functions
// ======================================

function showButtons(buttons) {

  options.innerHTML = "";

  buttons.forEach(item => {

    const button = document.createElement("button");

    button.type = "button";
    button.textContent = item.label;

    button.addEventListener("click", item.action);

    options.appendChild(button);
  });
}


function showMainMenu() {

  showButtons([
    {
      label: "Haircut Price",
      action: showPrice
    },
    {
      label: "Booking Information",
      action: showBookingInfo
    },
    {
      label: "Location",
      action: showLocation
    },
    {
      label: "Other Questions",
      action: () => {
        addMessage("Other Questions", "user");
        addMessage(
          "Please type your question below.",
          "bot"
        );
        input.focus();
      }
    },
    {
      label: "Book an Appointment",
      action: openBooking
    }
  ]);
}


// ======================================
// Haircut Price
// ======================================

function showPrice() {

  addMessage("Haircut Price", "user");

  addMessage(
    "Haircut: 170 GEL",
    "bot"
  );

  showButtons([
    {
      label: "Other Options",
      action: showOtherOptions
    },
    {
      label: "Back to Main Menu",
      action: showMainMenu
    }
  ]);
}


function showOtherOptions() {

  addMessage("Other Options", "user");

  addMessage(
    `Additional Options

Shampoo: +10 GEL
Hair Treatment: +30 GEL

Please note:
• Shampoo and treatment are additional options.
• They are not available as standalone services.
• Hair coloring, perms, straightening and other chemical services are not offered.`,
    "bot"
  );

  showButtons([
    {
      label: "Back to Main Menu",
      action: showMainMenu
    }
  ]);
}


// ======================================
// Booking Information
// ======================================

function showBookingInfo() {

  addMessage("Booking Information", "user");

  addMessage(
    "Please choose one of the options below.",
    "bot"
  );

  showButtons([
    {
      label: "Book an Appointment",
      action: openBooking
    },
    {
      label: "Important Information Before Booking",
      action: showBookingRules
    },
    {
      label: "Back to Main Menu",
      action: showMainMenu
    }
  ]);
}


function showBookingRules() {

  addMessage(
    "Important Information Before Booking",
    "user"
  );

  addMessage(
    `Important Booking Information

• Please book at least one day in advance.
• Same-day bookings are not available.
• Walk-ins are not accepted.
• Please provide reference photos when possible.
• Submitting the booking form does not confirm your appointment.
• The stylist will contact you to confirm your booking.

Appointment Details

• Haircut: approximately 1 hour.
• Major length changes: approximately 1.5 hours.
• Please contact the stylist if you are 15 minutes or more late.
• A late fee of 10 GEL applies for each 15-minute interval.
• Payment is accepted by cash or Georgian bank transfer.
• Credit and debit cards are not accepted.
• Payments are non-refundable after payment.`,
    "bot"
  );

  showButtons([
    {
      label: "Book an Appointment",
      action: openBooking
    },
    {
      label: "Back to Main Menu",
      action: showMainMenu
    }
  ]);
}


// ======================================
// Location
// ======================================

function showLocation() {

  addMessage("Location", "user");

  addLinkMessage(
    "Google Maps",
    GOOGLE_MAPS_URL
  );

  showButtons([
    {
      label: "Back to Main Menu",
      action: showMainMenu
    }
  ]);
}


// ======================================
// Booking Form
// ======================================

function openBooking() {

  addMessage("Book an Appointment", "user");

  bookingForm.style.display = "block";

  bookingForm.scrollIntoView({
    behavior: "smooth"
  });
}


closeBooking.addEventListener("click", function() {
  bookingForm.style.display = "none";
});


// ======================================
// Salon Knowledge
// ======================================

const answers = {

  consultation: `Hair Consultation

I can help you explore hairstyle ideas and discuss your hair concerns.

Available haircut styles include:
• Layered haircuts
• Bob hairstyles
• Wolf cuts
• Medium and long hairstyles
• Men's haircuts
• Face-framing styles
• Bangs

For a more accurate discussion, please share reference photos.

The final haircut recommendation depends on your hair condition, texture and preferences.`,

  services: `Services & Pricing

Haircut: 170 GEL
Shampoo: +10 GEL
Hair Treatment: +30 GEL

Hair coloring, perms, hair straightening and other chemical services are not available.`,

  booking: `Please use our online booking form.

Submitting the form does not confirm your appointment.
The stylist will contact you to confirm your booking.`,

  payment: `Payment Information

Payment is accepted by cash or Georgian bank transfer.

Credit and debit cards are not accepted.

Payments are non-refundable after payment.`,

  companion: `You are welcome to come with someone.

However, only one client can receive a haircut at a time.
Waiting seats are not guaranteed.

If both people would like a haircut, please submit booking requests for each person.`,

  fallback: `Thank you for your question!

I don't have enough information to answer that just yet.

We're continuously improving our salon information.

Thank you for your patience and understanding.`
};


// ======================================
// Existing Prepared Answers
// ======================================

function getAnswer(question) {

  const q = question.toLowerCase();

  if (
    q.includes("two people") ||
    q.includes("two of us") ||
    q.includes("together") ||
    q.includes("accompany") ||
    q.includes("bring someone") ||
    q.includes("ふたり") ||
    q.includes("二人") ||
    q.includes("2人") ||
    q.includes("付き添い") ||
    q.includes("一緒に")
  ) {
    return answers.companion;
  }

  if (
    q.includes("price") ||
    q.includes("cost") ||
    q.includes("how much") ||
    q.includes("170") ||
    q.includes("料金") ||
    q.includes("値段")
  ) {
    return answers.services;
  }

  if (
    q.includes("book") ||
    q.includes("appointment") ||
    q.includes("reservation") ||
    q.includes("予約")
  ) {
    return answers.booking;
  }

  if (
    q.includes("where") ||
    q.includes("location") ||
    q.includes("address") ||
    q.includes("marjanishvili") ||
    q.includes("場所") ||
    q.includes("住所")
  ) {
    return "Google Maps";
  }

  if (
    q.includes("payment") ||
    q.includes("cash") ||
    q.includes("card") ||
    q.includes("支払い") ||
    q.includes("カード")
  ) {
    return answers.payment;
  }

  if (
    q.includes("color") ||
    q.includes("colour") ||
    q.includes("perm") ||
    q.includes("straightening") ||
    q.includes("カラー") ||
    q.includes("パーマ")
  ) {
    return answers.services;
  }

  if (
    q.includes("haircut") ||
    q.includes("hairstyle") ||
    q.includes("layer") ||
    q.includes("bob") ||
    q.includes("wolf cut") ||
    q.includes("髪型") ||
    q.includes("カット")
  ) {
    return answers.consultation;
  }

  return null;
}


// ======================================
// Salon-related Question Filter
// ======================================

function isSalonRelated(question) {

  const terms = [

    "hair", "haircut", "hairstyle",
    "salon", "stylist", "booking",
    "appointment", "reservation",
    "price", "cost", "payment",
    "cash", "card", "location",
    "address", "shampoo", "treatment",
    "color", "colour", "perm",
    "straightening", "bangs", "layer",
    "bob", "wolf cut", "late",
    "child", "children", "scalp",
    "two people", "together", "companion",

    "髪", "美容室", "美容院", "ヘア",
    "カット", "予約", "料金", "値段",
    "場所", "住所", "支払い", "カラー",
    "パーマ", "シャンプー", "頭皮",
    "ふたり", "二人", "2人", "付き添い",
    "一緒に",

    "стрижка", "волос", "салон",
    "запись", "цена", "оплата",

    "თმა", "თმის", "სალონი",
    "ჩაწერა", "ფასი"
  ];

  const q = question.toLowerCase();

  return terms.some(term => q.includes(term));
}


// ======================================
// Receive Response from Apps Script
// ======================================

window.addEventListener("message", function(event) {

  const hiddenFrame = document.getElementById(
    "notionHiddenFrame"
  );

  if (
    !hiddenFrame ||
    event.source !== hiddenFrame.contentWindow
  ) {
    return;
  }

  const data = event.data;

  if (
    !data ||
    data.type !== "hairbot-response" ||
    !data.requestId
  ) {
    return;
  }

  const pending = pendingNotionRequests[data.requestId];

  if (!pending) return;

  clearTimeout(pending.timeout);

  delete pendingNotionRequests[data.requestId];

  pending.resolve(data);
});


// ======================================
// Send Question to Apps Script
// ======================================

function saveQuestionToNotion(question) {

  return new Promise((resolve, reject) => {

    const iframeName = "notionHiddenFrame";

    let hiddenFrame = document.getElementById(
      iframeName
    );

    if (!hiddenFrame) {

      hiddenFrame = document.createElement("iframe");

      hiddenFrame.id = iframeName;
      hiddenFrame.name = iframeName;
      hiddenFrame.style.display = "none";

      document.body.appendChild(hiddenFrame);
    }

    const requestId =
      Date.now().toString(36) +
      Math.random().toString(36).slice(2);

    const timeout = setTimeout(() => {

      delete pendingNotionRequests[requestId];

      reject(
        new Error("Apps Script response timeout.")
      );

    }, 30000);

    pendingNotionRequests[requestId] = {
      resolve: resolve,
      reject: reject,
      timeout: timeout
    };

    const sendForm = document.createElement("form");

    sendForm.method = "POST";
    sendForm.action = NOTION_WEB_APP_URL;
    sendForm.target = iframeName;
    sendForm.enctype = "application/x-www-form-urlencoded";
    sendForm.acceptCharset = "UTF-8";
    sendForm.style.display = "none";

    const fields = {
      question: question,
      requestId: requestId
    };

    Object.entries(fields).forEach(([key, value]) => {

      const field = document.createElement("input");

      field.type = "hidden";
      field.name = key;
      field.value = value;

      sendForm.appendChild(field);
    });

    document.body.appendChild(sendForm);

    try {

      sendForm.submit();

    } catch (error) {

      clearTimeout(timeout);
      delete pendingNotionRequests[requestId];

      sendForm.remove();

      reject(error);

      return;
    }

    setTimeout(() => {
      sendForm.remove();
    }, 5000);

  });

}


// ======================================
// Chat Input
// ======================================

form.addEventListener("submit", async function(event) {

  event.preventDefault();

  const question = input.value.trim();

  if (!question) return;

  addMessage(question, "user");

  input.value = "";

  const sendButton = form.querySelector(
    'button[type="submit"]'
  );

  sendButton.disabled = true;

  try {

    // 1. Check existing prepared answers
    const preparedAnswer = getAnswer(question);

    if (preparedAnswer === "Google Maps") {

      addLinkMessage(
        "Google Maps",
        GOOGLE_MAPS_URL
      );

      return;
    }

    if (preparedAnswer) {

      addMessage(preparedAnswer, "bot");

      return;
    }

    // 2. Ignore unrelated questions
    if (!isSalonRelated(question)) {

      addMessage(
        answers.fallback,
        "bot"
      );

      return;
    }

    // 3. Send unanswered salon question to Apps Script
    addMessage(
      "Checking your question...",
      "bot"
    );

    const result = await saveQuestionToNotion(question);

    // 4. Check actual Notion save result
    if (result && result.saved === true) {

      addMessage(
        "Thank you for your question! Your question has been received. We will review it and update our salon information.",
        "bot"
      );

    } else {

      console.error(
        "Notion save failed:",
        result
      );

      addMessage(
        "Sorry, your question could not be submitted right now. Please try again later.",
        "bot"
      );

    }

  } catch (error) {

    console.error(
      "Question submission error:",
      error
    );

    addMessage(
      "Sorry, we couldn't submit your question right now. Please try again later.",
      "bot"
    );

  } finally {

    sendButton.disabled = false;
    input.focus();

  }

});


// ======================================
// Initial Menu
// ======================================

showMainMenu();
