import toast from "react-hot-toast";

export const showInfo = (message) => {
  toast(message, {
    icon: "ℹ️",
  });
};

export const showSuccess = (message) => {
  toast(message, {
    icon: "✅",
  });
};

export const showError = (message) => {
  toast(message, {
    icon: "❌",
  });
};