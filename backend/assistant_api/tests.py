from django.test import TestCase
from .ai_engine import engine

class AIEngineTests(TestCase):
    def test_transfer_question_returns_relevant_faq(self):
        result = engine.answer("How can I send money to another person?")
        self.assertIn("transfer", result["topic"].lower())

    def test_unknown_question_has_fallback(self):
        result = engine.answer("Tell me about space telescopes")
        self.assertIn("answer", result)
