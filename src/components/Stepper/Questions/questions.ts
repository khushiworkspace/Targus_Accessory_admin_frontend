export const dockingQuestions = [
  {
    attributeName: "deviceType",
    question:
      "What devices are you currently using and considering for future roll-outs?",
    options: [
      { value: "USB 3.0", image: "USB 3.0.png" },
      { value: "USB-C", image: "USB-C.png" },
      { value: "Thunderbolt", image: "thunderbolt.png" },
    ],
  },
  {
    attributeName: "monitorType",
    question:
      "What monitor standards are you currently using and considering for future roll-outs?",
    options: [
      { value: "Display Port(DP)", image: "display-port.png" },
      { value: "HDMI 1.1", image: "HDMI1.1.png" },
      { value: "HDMI 2", image: "HDMI2.png" },
    ],
  },
  {
    attributeName: "confirmation",
    question: "How important is 8K resolution for you in the near future?",
    options: [
      { value: "Yes", image: "Yes.png" },
      { value: "No", image: "NO.png" },
    ],
  },
];

export const chargerQuestions = [
  {
    attributeName: "powerType",
    question:
      "Could you please provide information on the power requirements of your device?",
    options: [
      { value: "65W", image: "adapter65W.webp" },
      { value: "90W", image: "adapter90W.webp" },
      { value: "100W & above", image: "adapter100W.webp" },
    ],
  },
  {
    attributeName: "interfaceType",
    question: "What kind of interface does your device feature?",
    options: [
      { value: "USB-C", image: "adapter90W.webp" },
      { value: "Mini-USB", image: "adapter100W.webp" },
      { value: "USB-A", image: "adapter65W.webp" },
    ],
  },
];

export const privacyScreenQuestions = [
  {
    attributeName: "length",
    question: "What is the length or physical dimensions of your device?",
    options: [
      { value: "15.6", image: "privacy15.6.png" },
      { value: "14.1", image: "privacy14.1.png" },
      { value: "17", image: "privacy17.png" },
    ],
  },
  {
    attributeName: "aspect ratio",
    question: "What is the aspect ratio of your device's display?",
    options: [
      { value: "16:9", image: "ratio16.9.png" },
      { value: "16:10", image: "ratio16.10.png" },
      { value: "3:2", image: "ratio3.2.png" },
      { value: "4:3", image: "ratio4.3.png" },
      { value: "5:3", image: "ratio5.3.png" },
      { value: "5:4", image: "ratio5.4.png" },
    ],
  },
];

export const cableLocksQuestions = [
  {
    attributeName: "compatibleSlot",
    question: "Could you please provide lock slot compatibility of your device?",
    options: [
      { value: "Kensington T-Bar ", image: "kensingtonT-bar.webp" },
      { value: "Kensington Nano", image: "kensington-nano.webp" },
      { value: "Noble Wedgelock", image: "nobel-wedgelock.webp" },
    ],
  },
  {
    attributeName: "lockType",
    question: "What is the lock type of your device?",
    options: [
      { value: "Combination", image: "nobel-wedgelock.webp" },
      { value: "Keyed", image: "kensingtonT-bar.webp" },
    ],
  },
];
