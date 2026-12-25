from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from .knowledge import FAQS

class BankingFAQEngine:
    def __init__(self):
        self.questions = [item["question"] for item in FAQS]
        self.vectorizer = TfidfVectorizer(stop_words="english", ngram_range=(1, 2))
        self.matrix = self.vectorizer.fit_transform(self.questions)

    def answer(self, user_text):
        query_vector = self.vectorizer.transform([user_text])
        scores = cosine_similarity(query_vector, self.matrix).flatten()
        best_index = int(scores.argmax())
        confidence = float(scores[best_index])
        if confidence < 0.12:
            return {
                "answer": "I couldn't find a close match in my banking knowledge base. Try asking about accounts, deposits, withdrawals, transfers, statements, or security.",
                "topic": "No close match",
                "matched_question": None,
                "confidence": round(confidence, 3),
                "source": "Banking FAQ knowledge base",
            }
        item = FAQS[best_index]
        return {
            "answer": item["answer"],
            "topic": item["topic"],
            "matched_question": item["question"],
            "confidence": round(confidence, 3),
            "source": "Banking FAQ knowledge base",
        }

engine = BankingFAQEngine()
