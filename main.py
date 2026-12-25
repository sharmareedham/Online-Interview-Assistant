from ai_engine import generate_question, evaluate_answer

domain = "Data Structures"
level = "Beginner"

question = generate_question(domain, level)
print("QUESTION:")
print(question)

user_answer = input("Your Answer: ")

feedback = evaluate_answer(question, user_answer)

print("\nFEEDBACK:")
print(feedback)