import sqlite3, json, sys, io, datetime, time
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

db = sqlite3.connect(r'C:\Users\user\.local\share\mimocode\mimocode.db')
cur = db.cursor()

# All user text messages from all sessions (last 60 days)
cutoff = int((time.time() - 60*24*3600) * 1000)

print("=== USER TEXT MESSAGES (last 60 days) ===")
cur.execute("""
    SELECT m.session_id, m.time_created, p.data
    FROM message m
    JOIN part p ON p.message_id = m.id
    WHERE json_extract(m.data, '$.role') = 'user'
      AND json_extract(p.data, '$.type') = 'text'
      AND m.time_created > ?
    ORDER BY m.time_created
""", (cutoff,))
for row in cur.fetchall():
    sid = row[0]
    ts = row[1]
    try:
        d = json.loads(row[2])
        text = d.get('text', '')[:250]
    except:
        text = '(parse error)'
    if text and not text.startswith('<system'):
        dt = datetime.datetime.fromtimestamp(ts/1000).strftime('%m-%d %H:%M')
        print(f'[{dt}] {sid}: {text}')
        print()

# Also look at repeated file paths across all tool calls
print("\n=== MOST ACCESSED FILES (all time) ===")
cur.execute("""
    SELECT json_extract(p.data, '$.tool') as tool,
           json_extract(p.data, '$.state.input') as raw_input,
           count(*) as n
    FROM message m
    JOIN part p ON p.message_id = m.id
    WHERE json_extract(m.data, '$.role') = 'assistant'
      AND json_extract(p.data, '$.type') = 'tool'
      AND json_extract(p.data, '$.tool') IN ('read', 'edit', 'write', 'glob', 'grep')
    GROUP BY tool, raw_input
    ORDER BY n DESC
    LIMIT 30
""")
for row in cur.fetchall():
    inp = row[1][:150] if row[1] else ''
    print(f'  [{row[0]}] x{row[2]}: {inp}')

# Check for actor/subagent usage patterns
print("\n=== ACTOR/SUBAGENT REGISTRY ===")
cur.execute("""
    SELECT session_id, actor_id, mode, agent, description, status, background,
           turn_count, time_created, time_completed
    FROM actor_registry
    ORDER BY time_created DESC
    LIMIT 30
""")
for row in cur.fetchall():
    dt = datetime.datetime.fromtimestamp(row[8]/1000).strftime('%m-%d %H:%M') if row[8] else '?'
    desc = (row[4] or '')[:100]
    print(f'  [{dt}] session={row[0]}, mode={row[2]}, agent={row[3]}, status={row[5]}, desc={desc}')

# Check task patterns
print("\n=== TASKS ===")
cur.execute("""
    SELECT session_id, id, status, summary, created_at, ended_at
    FROM task
    ORDER BY created_at DESC
    LIMIT 30
""")
for row in cur.fetchall():
    dt = datetime.datetime.fromtimestamp(row[4]/1000).strftime('%m-%d %H:%M') if row[4] else '?'
    summary = (row[3] or '')[:100]
    print(f'  [{dt}] session={row[0]}, task={row[1]}, status={row[2]}, summary={summary}')

db.close()
