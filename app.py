from flask import Flask, render_template, request
import pandas as pd
import pickle

app = Flask(__name__)

# Load model and columns
model = pickle.load(open("model.pkl", "rb"))
columns = pickle.load(open("columns.pkl", "rb"))


# ================= HOME PAGE =================
@app.route('/')
def home():
    return render_template("home.html")


# ================= PREDICTION PAGE =================
@app.route('/predict_page')
def predict_page():
    return render_template("index.html")


# ================= PREDICTION =================
@app.route('/predict', methods=['POST'])
def predict():
    try:
        # Get input values
        tenure = float(request.form['tenure'])
        monthly = float(request.form['monthly'])
        contract = request.form['contract']

        # Create dataframe with all columns
        input_df = pd.DataFrame(columns=columns)

        # Numeric values
        input_df.loc[0, "tenure"] = tenure
        input_df.loc[0, "MonthlyCharges"] = monthly

        # One-hot encoding
        contract_col = f"Contract_{contract}"

        if contract_col in input_df.columns:
            input_df.loc[0, contract_col] = 1

        # Fill remaining columns with 0
        input_df.fillna(0, inplace=True)

        # Prediction
        result = model.predict(input_df)

        if result[0] == 1:
            output = "⚠️ Customer Will Churn"
        else:
            output = "✅ Customer Will Stay"

        return render_template(
            "result.html",
            prediction_text=output
        )

    except Exception as e:

        return render_template(
            "result.html",
            prediction_text=f"Error: {str(e)}"
        )


if __name__ == "__main__":
    app.run(debug=True)