def get_next_difficulty(score: int, current_difficulty: str):
    """
    Decide the next difficulty level based on score.
    """

    if current_difficulty == "easy":
        if score >= 1:
            return "medium"
        return "easy"

    elif current_difficulty == "medium":
        if score >= 1:
            return "hard"
        return "easy"

    elif current_difficulty == "hard":
        if score >= 1:
            return "hard"
        return "medium"

    return "easy"