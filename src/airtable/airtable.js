import Airtable from "airtable";

const apiKey = import.meta.env.VITE_AIRTABLE_KEY;
const baseId = import.meta.env.VITE_AIRTABLE_ID;

const pulsewaveBase = new Airtable({ apiKey }).base(baseId);

export default pulsewaveBase;
