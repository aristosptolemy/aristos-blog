'use server'
const url = 'https://script.google.com/macros/s/AKfycbyGkk8VxhLxS6mE8uWe0WrjnBrlRSZxcUkmwLTF5qzkUhuqkfd2hycYG93PyWWHMCZPHA/exec'

export const contactPost = async (
  data: Record<string, unknown>
) => {
  const result = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  const json = await result.json();

  console.log(json);

  return json;
};

