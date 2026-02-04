import random
from typing import Dict, Any

class AIService:
    @staticmethod
    async def analyze_deed(description: str) -> Dict[str, Any]:
        """
        Analyzes the text of a good deed and returns star attributes.
        In a real scenario, this would call an LLM (OpenAI/Gemini).
        """
        # Mock logic based on keywords
        description = description.lower()
        
        attributes = {
            "category": "general",
            "color": "#FFD966", # Default warm yellow
            "intensity_boost": 0.1,
            "size_boost": 0.05,
            "sentiment": "positive"
        }
        
        # Empathy / Social
        if any(w in description for w in ["помог", "поддержал", "выслушал", "доброта", "улыбка"]):
            attributes["category"] = "empathy"
            attributes["color"] = "#FFB6C1" # Light pink
            attributes["intensity_boost"] = 0.15
            
        # Ecology / Nature
        elif any(w in description for w in ["дерево", "мусор", "экология", "природа", "животн"]):
            attributes["category"] = "ecology"
            attributes["color"] = "#90EE90" # Light green
            attributes["intensity_boost"] = 0.12
            
        # Education / Help
        elif any(w in description for w in ["учеба", "научил", "объяснил", "код", "проект"]):
            attributes["category"] = "wisdom"
            attributes["color"] = "#ADD8E6" # Light blue
            attributes["intensity_boost"] = 0.18
            
        # Random variation to make it feel "AI-ish"
        attributes["intensity_boost"] *= random.uniform(0.8, 1.2)
        attributes["size_boost"] *= random.uniform(0.8, 1.2)
        
        return attributes

ai_service = AIService()
