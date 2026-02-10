// Notion records may be wrapped as value.value in newer responses.
export default function getRecordValue (record) {
  return record?.value?.value ?? record?.value ?? record
}
