import pandas as pd
import matplotlib.pyplot as plt

# 1. Load the sample dataset
df = pd.read_csv("sample_campus_feedback.csv")
print("Total posts loaded:", len(df))

# 2. Automatic keyword categorization
def auto_categorize(text):
    t = str(text).lower()
    if any(w in t for w in ["mess", "food", "dal", "roti", "breakfast", "dinner", "canteen", "tea", "poha"]):
        return "Mess & Food"
    elif any(w in t for w in ["wi-fi", "water", "fan", "tap", "bathroom", "light", "washing", "geyser", "ac", "projector", "library"]):
        return "Hostel & Facilities"
    elif any(w in t for w in ["lab", "exam", "mid-sem", "end-sem", "assignment", "datesheet", "syllabus", "attendance", "grading", "viva", "class"]):
        return "Academics & Exams"
    else:
        return "Student Well-Being"

df["category"] = df["issue_text"].apply(auto_categorize)

# 3. Print summary table (matches Table 1 in your report)
print("\nCategory Summary:")
print(df.groupby("category").agg(
    posts=("post_id", "count"),
    total_upvotes=("upvotes", "sum"),
    mean_upvotes=("upvotes", "mean"),
    resolved=("status", lambda s: (s == "Resolved").sum())
).sort_values("total_upvotes", ascending=False))

# 4. Chart 1: Total Upvotes by Category
cat_upvotes = df.groupby("category")["upvotes"].sum().sort_values(ascending=False)
cat_upvotes.plot(kind="bar", color=["#1f77b4", "#2ca02c", "#ff7f0e", "#9467bd"], figsize=(6, 3.5), title="Total Student Upvotes by Auto-Assigned Category")
plt.ylabel("Total Upvotes")
plt.xticks(rotation=15, ha="right")
plt.tight_layout()
plt.savefig("category_upvotes.png", dpi=150)
plt.show()

# 5. Chart 2: Weekly Upvotes Trend
week_order = [f"Week {i}" for i in range(1, 10)]
week_upvotes = df.groupby("week")["upvotes"].sum().reindex(week_order)
plt.figure(figsize=(6, 3.5))
plt.plot(range(1, 10), week_upvotes.values, marker="o", color="#0b3d91", linewidth=2)
plt.fill_between(range(1, 10), week_upvotes.values, alpha=0.15, color="#0b3d91")
plt.title("Weekly Anonymous Student Issue Activity (Upvotes)")
plt.xlabel("Academic Week")
plt.ylabel("Total Upvotes")
plt.xticks(range(1, 10), [f"W{i}" for i in range(1, 10)])
plt.tight_layout()
plt.savefig("weekly_upvotes.png", dpi=150)
plt.show()