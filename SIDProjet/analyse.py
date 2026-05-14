import pandas as pd
from hive_connection import get_connection

def get_dataframe(query):
    conn = get_connection()
    df = pd.read_sql(query, conn)
    conn.close()
    return df


# Exemple analyse ventes
query = """
SELECT 
  id_client,
  SUM(montant) AS total_achat
FROM fait_ventes
GROUP BY id_client
"""

df = get_dataframe(query)

print(df)