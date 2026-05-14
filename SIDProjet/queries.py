QUERIES = {
    "ca_produits": """
        SELECT p.nom_produit, SUM(f.montant)
        FROM fait_ventes f
        JOIN dim_produit p ON f.id_produit = p.id_produit
        GROUP BY p.nom_produit
        ORDER BY 2 DESC
    """,

    "analyse_clients": """
        SELECT c.id_client, c.nom,
               COUNT(f.id_vente),
               SUM(f.quantite),
               SUM(f.montant),
               AVG(f.montant)
        FROM fait_ventes f
        JOIN dim_client c ON f.id_client = c.id_client
        GROUP BY c.id_client, c.nom
        ORDER BY 5 DESC
    """,

    "top_clients": """
        SELECT c.nom, SUM(f.montant)
        FROM fait_ventes f
        JOIN dim_client c ON f.id_client = c.id_client
        GROUP BY c.nom
        ORDER BY 2 DESC
    """,

    "top_produits": """
        SELECT p.nom_produit, SUM(f.quantite)
        FROM fait_ventes f
        JOIN dim_produit p ON f.id_produit = p.id_produit
        GROUP BY p.nom_produit
        ORDER BY 2 DESC
    """
}