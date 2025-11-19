# Green Purpose Test

- Thank you for this fun opportunity.
- Hopefully I completed everything.
- I made a button that redirects you to the server component right at the start.
- It was mostly smooth but some things I had trouble with are, making jest work, and testing. But hopefully I ironed it out.
- There is a component that is specifically mentioned not to use client side fetches and I almost did because I just made the endpoints, I was too excited to use it :D

## Prerequisites

- Node.js and npm installed

## Installation

1. Clone the repository:
   ```sh
   git clone <repository-url>
   cd <project-directory>
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Generate prisma client
   ```sh
    npx prisma generate
   ```
4. Run locally
   ```sh
    npm run dev
   ```

# API

#### Base URL

```
http://localhost:3000
```

## Endpoints

### GET /message

**Response:**

`status` `200`

```ts
{
  success: *secret message*
  data: {
    id: string
    text: string
  }[]
}
```

`status` `400`

```ts
{
  error: "Text message missing"
}
```

```ts
{
  error: "Message is empty"
}
```

`status` `404`

```ts
{
  error: "No message saved"
}
```

### POST /message

**Response:**

`status` `201`

```ts
{
  success: *secret message*
  data: {
    id: string
    text: string
  }
}
```

`status` `404`

```ts
{
  error: "No message saved"
}
```
