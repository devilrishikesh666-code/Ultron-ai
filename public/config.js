export const config = {
  assistantName: 'Ultron AI',
  creator: 'Rishikesh Singh',
  domain: 'iamrishikesh.wuaze.com',
  memoryKey: 'ultronMemoriesV2',
  chatKey: 'ultronChatV2'
};
export const $ = id => document.getElementById(id);
export function download(name, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
  a.download = name; a.click(); URL.revokeObjectURL(a.href);
}
