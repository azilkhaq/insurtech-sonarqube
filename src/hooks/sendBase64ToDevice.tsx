
export const sendBase64ToDevice = (base64String: string, device: string) => {
  try {
    if (device === "android") {
      if (window.Android && typeof window.Android.saveBase64ImageData === "function") {
        window.Android.saveBase64ImageData(base64String, "onImageSaveResult");
        return true;
      } else {
        console.error("Android interface not available or saveBase64ImageData not found.");
        return false;
      }
    }

    if (device === "ios") {
      const handlerName = "base64PdfContract";
      const messageBody = {
        base64PdfContract: base64String,
      };
      if (window.webkit?.messageHandlers?.[handlerName]) {
        window.webkit.messageHandlers[handlerName].postMessage(messageBody);
        return true;
      } else {
        console.error("iOS interface not available or handler not found.");
        return false;
      }
    }

    console.warn("Device not supported, fallback to web.");
    return false;
  } catch (error) {
    console.error("Error sending base64 string to device:", error);
    return false;
  }
};
