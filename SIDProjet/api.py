from flask import Flask, jsonify
from flask_cors import CORS
from hive_query import run_query

app = Flask(__name__)
CORS(app)

# =========================
# 🟢 1. CA par client
# =========================
@app.route("/api/ventes")
def ventes():
    query = """
    SELECT 
      id_client,
      SUM(montant) AS total
    FROM ecommerce_dw.fait_ventes
    GROUP BY id_client
    ORDER BY total DESC
    """
    data = run_query(query)

    return jsonify([
        {"id_client": row[0], "total": float(row[1]) or 0}
        for row in data
    ])


# =========================
# 🟢 2. Clients
# =========================
@app.route("/api/clients")
def clients():
    query = """
    SELECT 
      c.id_client,
      c.nom,
      COUNT(f.id_vente),
      SUM(f.quantite),
      SUM(f.montant),
      AVG(f.montant)
    FROM ecommerce_dw.fait_ventes f
    JOIN ecommerce_dw.dim_client c 
      ON f.id_client = c.id_client
    GROUP BY c.id_client, c.nom
    ORDER BY SUM(f.montant) DESC
    """
    data = run_query(query)

    return jsonify([
        {
            "id_client": row[0],
            "nom": row[1],
            "nb_achats": row[2],
            "quantite": row[3],
            "total_depense": float(row[4]) or 0,
            "panier_moyen": float(row[5]) or 0
        }
        for row in data
    ])


# =========================
# 🟢 3. PRODUITS (amélioré)
# =========================
@app.route("/api/produits")
def produits():
    query = """
    SELECT 
      p.nom_produit,
      SUM(f.quantite),
      SUM(f.montant)
    FROM ecommerce_dw.fait_ventes f
    JOIN ecommerce_dw.dim_produit p 
      ON f.id_produit = p.id_produit
    GROUP BY p.nom_produit
    ORDER BY SUM(f.quantite) DESC
    """
    data = run_query(query)

    return jsonify([
        {
            "produit": row[0],
            "quantite": int(row[1]) or 0,
            "ca": float(row[2]) or 0
        }
        for row in data
    ])


# =========================
# 🟢 4. KPI
# =========================
@app.route("/api/kpi")
def kpi():
    query = """
    SELECT 
      SUM(montant),
      SUM(quantite),
      COUNT(DISTINCT id_client)
    FROM ecommerce_dw.fait_ventes
    """
    data = run_query(query)[0]

    return jsonify({
        "chiffre_affaires": float(data[0]) or 0,
        "quantite_totale": int(data[1]) or 0,
        "nb_clients": int(data[2]) or 0
    })


# =========================
# 🌍 5. GEOGRAPHIE (NOUVEAU)
# =========================
@app.route("/api/geographie")
def geographie():
    query = """
    SELECT 
      c.ville,
      c.region,
      SUM(f.montant) AS total_ca
    FROM ecommerce_dw.fait_ventes f
    JOIN ecommerce_dw.dim_client c 
      ON f.id_client = c.id_client
    GROUP BY c.ville, c.region
    ORDER BY total_ca DESC
    """
    data = run_query(query)

    return jsonify([
        {
            "ville": row[0],
            "region": row[1],
            "ca": float(row[2]) or 0
        }
        for row in data
    ])


# =========================
# 📅 6. VENTES PAR JOUR
# =========================
@app.route("/api/ventes/jour")
def ventes_jour():
    query = """
    SELECT 
      t.date_vente,
      SUM(f.montant) AS total
    FROM ecommerce_dw.fait_ventes f
    JOIN ecommerce_dw.dim_temps t 
      ON f.id_temps = t.id_temps
    GROUP BY t.date_vente
    ORDER BY t.date_vente
    """
    data = run_query(query)

    return jsonify([
        {
            "date": str(row[0]),
            "total": float(row[1]) or 0
        }
        for row in data
    ])


# =========================
# 📆 7. VENTES PAR MOIS (NOUVEAU)
# =========================
@app.route("/api/ventes/mois")
def ventes_mois():
    query = """
    SELECT 
      t.annee,
      t.mois,
      SUM(f.montant) AS total
    FROM ecommerce_dw.fait_ventes f
    JOIN ecommerce_dw.dim_temps t 
      ON f.id_temps = t.id_temps
    GROUP BY t.annee, t.mois
    ORDER BY t.annee, t.mois
    """
    data = run_query(query)

    return jsonify([
        {
            "annee": row[0],
            "mois": row[1],
            "total": float(row[2]) or 0
        }
        for row in data
    ])


# =========================
# �️ 8. CA PAR CATEGORIE
# =========================
@app.route("/api/categories")
def categories():
    query = """
    SELECT 
      p.categorie,
      SUM(f.montant) AS total
    FROM ecommerce_dw.fait_ventes f
    JOIN ecommerce_dw.dim_produit p 
      ON f.id_produit = p.id_produit
    GROUP BY p.categorie
    ORDER BY total DESC
    """
    data = run_query(query)

    return jsonify([
        {
            "categorie": row[0],
            "ca": float(row[1]) or 0
        }
        for row in data
    ])


# =========================# 🌍 9. GEOGRAPHIE PAR PAYS
# =========================
@app.route("/api/pays")
def pays():
    query = """
    SELECT 
      c.pays,
      COUNT(f.id_vente) AS nb_ventes,
      SUM(f.quantite) AS volume_total,
      SUM(f.montant) AS ca_total,
      AVG(f.montant) AS panier_moyen
    FROM ecommerce_dw.fait_ventes f
    JOIN ecommerce_dw.dim_client c 
      ON f.id_client = c.id_client
    GROUP BY c.pays
    ORDER BY ca_total DESC
    """
    data = run_query(query)

    return jsonify([
        {
            "pays": row[0],
            "nb_ventes": int(row[1]) or 0,
            "volume_total": int(row[2]) or 0,
            "ca_total": float(row[3]) or 0,
            "panier_moyen": float(row[4]) or 0
        }
        for row in data
    ])


# =========================# �🚀 RUN
# =========================
if __name__ == "__main__":
    app.run(debug=True)