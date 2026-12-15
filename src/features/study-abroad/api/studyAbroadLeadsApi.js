import axiosInstance from "../../../core/config/axiosInstance";

const STUDY_ABROAD_LEADS_PATH = "/user-service/study-abroad/leads/all";

export const fetchStudyAbroadLeads = async () => {
  const response = await axiosInstance.get(STUDY_ABROAD_LEADS_PATH);
  const payload = response?.data;

  if (Array.isArray(payload?.data)) {
    return payload.data;
  }

  return Array.isArray(payload) ? payload : [];
};
