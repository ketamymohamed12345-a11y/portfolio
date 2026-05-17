from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/submit_contact', methods=['POST'])
def submit_contact():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    message = data.get('message')
    
    if not all([name, email, message]):
        return jsonify({'status': 'error', 'message': 'All fields are required.'}), 400
        
    import time
    time.sleep(1)
    
    return jsonify({'status': 'success', 'message': f'Thank you {name}, your message has been sent successfully!'})

@app.route('/api/demo/sales')
def api_sales():
    # Return mock data for Sales Analysis Dashboard
    return jsonify({
        'title': 'Sales Analysis Dashboard',
        'labels': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        'revenue': [12000, 15000, 18000, 14000, 22000, 26000, 25000, 29000, 31000, 35000, 42000, 48000],
        'orders': [120, 140, 165, 130, 210, 240, 235, 270, 290, 310, 380, 430]
    })

@app.route('/api/demo/countries')
def api_countries():
    # Return mock socio-economic comparison data
    return jsonify({
        'title': 'Developed vs Developing socio-economics',
        'categories': ['GDP per Capita ($)', 'Life Expectancy (Years)', 'Education Index (%)', 'Healthcare Expenditure (%)'],
        'developed': [45000, 81, 92, 11.5],
        'developing': [5200, 67, 64, 4.8]
    })

@app.route('/api/demo/segmentation')
def api_segmentation():
    # Return clusters for Customer Segmentation model
    return jsonify({
        'title': 'K-Means Customer Segmentation',
        'clusters': [
            # Low spend, High loyalty (Loyalists)
            {'name': 'Loyalists', 'data': [{'x': 20, 'y': 80}, {'x': 25, 'y': 85}, {'x': 30, 'y': 75}, {'x': 18, 'y': 90}, {'x': 28, 'y': 82}], 'color': '#00f0ff'},
            # High spend, High loyalty (VIPs)
            {'name': 'VIPs', 'data': [{'x': 85, 'y': 90}, {'x': 90, 'y': 95}, {'x': 78, 'y': 85}, {'x': 88, 'y': 88}, {'x': 95, 'y': 92}], 'color': '#ff003c'},
            # Low spend, Low loyalty (Churndashers)
            {'name': 'Churndashers', 'data': [{'x': 15, 'y': 20}, {'x': 10, 'y': 15}, {'x': 25, 'y': 30}, {'x': 30, 'y': 22}, {'x': 22, 'y': 18}], 'color': '#ffb800'}
        ]
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
