import axiosInstance from "../../../core/config/axiosInstance";

const ORDER_SERVICE_BASE = "http://65.0.147.157:9029/api/order-service";

export const getSilverMakingCharges = () =>
  axiosInstance.get(`${ORDER_SERVICE_BASE}/getSilverMakingCharges`, {
    headers: { accept: "*/*" },
  });

export const saveSilverMakingCharge = ({ id, grams, makingAmount }) => {
  const payload = {
    grams: Number(grams),
    makingAmount: Number(makingAmount),
  };

  if (id) {
    payload.id = id;
  }

  return axiosInstance.patch(
    `${ORDER_SERVICE_BASE}/silverMakingCharges`,
    payload,
    {
      headers: {
        accept: "*/*",
        "Content-Type": "application/json",
      },
    },
  );
};
