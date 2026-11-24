# I Built My Own RAG — Here's How It Works

*2 min read*

A few months ago, I built my own RAG system to understand how AI can answer questions using our own documents. I never got around to writing about it, so here we are.

The entire system runs locally using Python, Ollama and ChromaDB.

## What is RAG?

RAG stands for Retrieval-Augmented Generation.

Imagine giving an AI a 500-page book and asking a question about it. Instead of sending the entire book to the AI every time, we search for the relevant parts and send only those along with the question.

That's essentially what RAG does.

## What are vectors?

Vectors are simply arrays of numbers. In RAG, we use them to represent the meaning of text.

For example:

```python
"Dog"    → [0.91, 0.82, 0.12]
"Puppy"  → [0.89, 0.85, 0.14]
"Laptop" → [0.12, 0.21, 0.92]
```

These are imaginary values, but notice how Dog and Puppy have similar vectors.

This allows us to search based on meaning rather than just matching words.

The process of converting text into these vectors is called **embedding**.

## How does my RAG work?

### 1. Extract and split the text

![RAG first Part flow](https://tcxxzqgxgownlojf.public.blob.vercel-storage.com/Blog/RAG%201.png)


I use PyMuPDF to extract text from PDFs and split it into smaller pieces called chunks.

```python
CHUNK_SIZE = 1000
CHUNK_OVERLAP = 200
```

Each chunk contains up to 1,000 characters, with a 200-character overlap to avoid losing context between chunks.

### 2. Generate vector embeddings

I use `nomic-embed-text` through Ollama to convert each chunk into a vector.

```python
def create_embedding(text):
    response = ollama.embed(
        model="nomic-embed-text",
        input=text,
    )

    return response["embeddings"][0]
```

The embedding model takes text and returns an array of numbers representing its meaning.

### 3. Store vectors in a database

I use ChromaDB to store the vectors alongside their original text and source information.

```python
collection.add(
    ids=[f"chunk_{document_id}"],
    embeddings=[embedding],
    documents=[chunk],
    metadatas=[{
        "source": page["source"],
        "page": page["page"],
    }],
)
```

Storing the source and page number also helps me trace where the information came from.

### 4. Retrieve relevant information

![RAG Second Part flow](https://tcxxzqgxgownlojf.public.blob.vercel-storage.com/Blog/RAG%202.png)

When a user asks a question, I convert that question into a vector using the same embedding model.

```python
query_embedding = create_embedding(question)

results = collection.query(
    query_embeddings=[query_embedding],
    n_results=5,
)
```

ChromaDB compares the question's vector with the stored vectors and returns the five closest matches.

### 5. Generate the answer

Finally, I send the retrieved text along with the original question to Llama 3.2.

```python
prompt = f"""
Answer using the provided context.

Context: {context_text}
Question: {question}
"""

response = ollama.chat(
    model="llama3.2",
    messages=[{
        "role": "user",
        "content": prompt,
    }],
)
```

The AI now has relevant information from my documents to help answer the question.

## Final thoughts

Building my own RAG helped me understand that you don't always need to train or fine-tune an AI model to give it access to new information.

Sometimes, you just need to find the right information and give it to the model at the right time.

The entire project runs locally, requires no paid APIs, and is built without LangChain.

Source code: https://github.com/kush34/rag
