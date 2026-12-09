import{a as e,i as t,n,r}from"./logger-BQWsFTkk.js";import{A as i,C as a,D as o,E as s,I as c,L as l,O as u,R as d,S as f,T as ee,_ as p,a as m,b as h,c as g,d as _,f as te,g as ne,h as re,i as v,k as y,l as b,m as x,n as S,o as C,p as ie,r as w,s as ae,t as T,u as oe,v as se,w as ce,x as le,y as ue}from"./schema-B3iI3isu.js";import{n as de,r as E,t as fe}from"./database-service-core-CcTKeZJa.js";import{t as D}from"./constants-iwznen5Y.js";import{t as O}from"./thread-history-search-vector-B_NWWCjC.js";import{x as k}from"./chunk-E4Q7R6FO-69edTocI.js";k();var A={name:`uuid-ossp`,setup:async(e,t)=>({bundlePath:new URL(`/memorall/studio/assets/uuid-ossp.tar-B_ARvRrM.gz`,``+import.meta.url)})};k();var j={name:`pgvector`,setup:async(e,t)=>({emscriptenOpts:t,bundlePath:new URL(`/memorall/studio/assets/vector.tar-B6mD7VLQ.gz`,``+import.meta.url)})};k();var M={name:`pg_trgm`,setup:async(e,t)=>({bundlePath:new URL(`/memorall/studio/assets/pg_trgm.tar-3zayjqji.gz`,``+import.meta.url)})},N=64;function P(e){let t=e.FS?.filesystems?.IDBFS;if(!t||t.__memorallFastSync||typeof t.syncfs!=`function`||typeof t.getLocalSet!=`function`||typeof t.getRemoteSet!=`function`||typeof t.reconcile!=`function`||typeof t.storeLocalEntry!=`function`||typeof t.removeLocalEntry!=`function`)return;t.__memorallFastSync=!0;let n=new Map,r=t.getRemoteSet.bind(t),i=t.syncfs.bind(t),a=(e,i)=>{let a=n.get(e.mountpoint);if(!a){r(e,i);return}t.getDB(e.mountpoint,(t,o)=>{if(t||!o){n.delete(e.mountpoint),r(e,i);return}i(null,{type:`remote`,db:o,entries:{...a}})})},o=(e,n,r)=>{let i=null,a=()=>{let o;try{o=e.transaction([t.DB_STORE_NAME],`readonly`)}catch(e){r(e);return}let s=o.objectStore(t.DB_STORE_NAME),c=i===null?null:IDBKeyRange.lowerBound(i,!0),l=s.getAllKeys(c,N),u=s.getAll(c,N);o.onabort=o.onerror=e=>{e.preventDefault(),r(o.error??Error(`IDBFS batch read failed`))},o.oncomplete=()=>{let e=l.result??[],t=u.result??[];if(e.length===0){r(null);return}for(let r=0;r<e.length;r+=1){let i=t[r];i&&n(`${e[r]}`,i)}i=e[e.length-1],a()}};a()},s=(e,r,a)=>{t.getDB(e.mountpoint,(s,c)=>{if(s||!c){i(e,!0,a);return}let l={},u=null,d=e=>{e&&!u&&(u=e)};o(c,(e,n)=>{if(l[e]={timestamp:n.timestamp},u)return;let i=r.entries[e];i&&i.timestamp.getTime()===n.timestamp.getTime()||t.storeLocalEntry(e,n,d)},i=>{let o=Object.keys(r.entries).filter(e=>!(e in l)).sort().reverse();if(!i&&!u)for(let e of o)t.removeLocalEntry(e,d);let s=i??u;if(s){n.delete(e.mountpoint),a(s);return}n.set(e.mountpoint,l),a(null)})})};t.syncfs=(e,r,i)=>{t.getLocalSet(e,(o,c)=>{if(o||!c){i(o??Error(`IDBFS local set unavailable`));return}if(r){s(e,c,i);return}a(e,(r,a)=>{if(r||!a){n.delete(e.mountpoint),i(r??Error(`IDBFS remote set unavailable`));return}t.reconcile(c,a,t=>{if(t){n.delete(e.mountpoint),i(t);return}n.set(e.mountpoint,c.entries),i(null)})})})}}var F={name:`memorall-idb-fast-sync`,setup:async(e,t)=>({emscriptenOpts:{...t,preRun:[...t?.preRun??[],e=>P(e)]}})};function I(e){return e[Symbol.for(`drizzle:Name`)]}function L(e){return e[Symbol.for(`drizzle:Columns`)]}function R(e){return e[Symbol.for(`drizzle:ExtraConfigBuilder`)]}function z(t){try{let e=I(t),n=L(t),r=[],i=[];for(let[e,t]of Object.entries(n)){let n=t,a=n.name||e,o=`${a} `,s=n.columnType;switch(s){case`PgUUID`:o+=`UUID`;break;case`PgText`:o+=`TEXT`;break;case`PgTimestamp`:o+=`TIMESTAMP`;break;case`PgJsonb`:o+=`JSONB`;break;case`PgReal`:o+=`REAL`;break;case`PgInteger`:o+=`INTEGER`;break;case`PgSerial`:o+=`SERIAL`;break;case`PgBigSerial`:o+=`BIGSERIAL`;break;case`PgBoolean`:o+=`BOOLEAN`;break;case`PgVarchar`:let e=n.size;o+=e?`VARCHAR(${e})`:`VARCHAR`;break;case`PgVector`:let t=n.dimensions||768;o+=`VECTOR(${t})`;break;default:o+=`TEXT`}n.primary&&(o+=` PRIMARY KEY`),n.notNull&&(o+=` NOT NULL`);let c=n.default,l=n.hasDefault,u=n.generated?.type===`always`||n.autoIncrement,d=!1,f=!1;if(l&&c){if(typeof c==`object`&&c){let e=c;if(e.sql&&typeof e.sql==`object`){let t=e.sql,n=String(t.sql||``);d=n.includes(`gen_random_uuid`)||n.includes(`uuid_generate_v4`),f=n.includes(`now()`)||n.includes(`NOW()`)||n.includes(`CURRENT_TIMESTAMP`)}let t=String(c);!d&&!f&&(d=t.includes(`defaultRandom`)||t.includes(`gen_random_uuid`)||t.includes(`random`),f=t.includes(`defaultNow`)||t.includes(`NOW`)||t.includes(`now`))}else if(typeof c==`function`){let e=c.toString();d=e.includes(`gen_random_uuid`)||e.includes(`defaultRandom`),f=e.includes(`now`)||e.includes(`defaultNow`)||e.includes(`NOW`)}else{let e=String(c);d=e.includes(`defaultRandom`)||e.includes(`gen_random_uuid`)||e.includes(`random`),f=e.includes(`defaultNow`)||e.includes(`NOW`)||e.includes(`now`)}}if(s===`PgUUID`&&n.primary&&!d&&(d=!0),s===`PgTimestamp`&&(a.includes(`created`)||a.includes(`updated`))&&(f=!0),d&&s===`PgUUID`)o+=` DEFAULT gen_random_uuid()`;else if(f&&s===`PgTimestamp`)o+=` DEFAULT NOW()`;else if(u&&(s===`PgInteger`||s===`PgSerial`))s===`PgInteger`&&(o=o.replace(`INTEGER`,`SERIAL`));else if(c!==void 0){if(typeof c==`function`){let e=c.toString();e.includes(`gen_random_uuid`)||e.includes(`defaultRandom`)?o+=` DEFAULT gen_random_uuid()`:(e.includes(`now`)||e.includes(`defaultNow`))&&(o+=` DEFAULT NOW()`)}else s===`PgJsonb`&&typeof c==`object`?o+=` DEFAULT '${JSON.stringify(c)}'`:typeof c==`string`?o+=` DEFAULT '${c}'`:(typeof c==`boolean`||typeof c==`number`)&&(o+=` DEFAULT ${c}`)}if(n.references&&typeof n.references==`function`)try{let e=n.references(),t=I(e.table),r=e.name;t&&r&&i.push(`FOREIGN KEY (${a}) REFERENCES ${t}(${r})`)}catch{}r.push(o)}return`CREATE TABLE IF NOT EXISTS ${e} (\n  ${[...r,...i].join(`,
  `)}\n);`}catch(t){return e(`Failed to generate CREATE TABLE SQL:`,t),`-- Failed to generate table SQL`}}function B(e){try{let t=I(e),n=R(e);if(!n)return[];let r=L(e),i={};for(let[e,t]of Object.entries(r))i[e]={name:t.name||e};return n(i).map(e=>{try{let n=e.config,r=n?.name||`${t}_${Date.now()}_idx`,i=(n?.columns)?.map(e=>e.name).filter(Boolean).join(`, `);return i?`CREATE INDEX IF NOT EXISTS ${r} ON ${t}(${i});`:``}catch{return``}}).filter(Boolean)}catch{return[]}}function V(e){return{table:z(e),indexes:B(e)}}var pe=async e=>{let t=V(c),n=V(o),r=V(y),d=V(ee),m=V(f),g=V(ue),v=V(p),b=V(re),S=V(ie),C=V(_),w=`
    -- Enable extensions
    CREATE EXTENSION IF NOT EXISTS vector;
    CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
    CREATE EXTENSION IF NOT EXISTS pg_trgm;

    CREATE OR REPLACE FUNCTION update_updated_at_column()
    RETURNS TRIGGER AS $$
    BEGIN
      NEW.updated_at = CURRENT_TIMESTAMP;
      RETURN NEW;
    END;
    $$ language 'plpgsql';

    CREATE OR REPLACE FUNCTION set_created_updated_timestamps()
    RETURNS TRIGGER AS $$
    BEGIN
      IF NEW.created_at IS NULL THEN
        NEW.created_at = CURRENT_TIMESTAMP;
      END IF;
      RETURN NEW;
    END;
    $$ language 'plpgsql';

    ${t.table}
    ${t.indexes.join(`
`)}

    ${n.table}
    ${n.indexes.join(`
`)}

    ${r.table}
    ${r.indexes.join(`
`)}

    ${d.table}
    ${d.indexes.join(`
`)}

    ${m.table}
    ${m.indexes.join(`
`)}

    ${g.table}
    ${g.indexes.join(`
`)}

    ${v.table}
    ${v.indexes.join(`
`)}

    ${b.table}
    ${b.indexes.join(`
`)}

    ${S.table}
    ${S.indexes.join(`
`)}

    ${C.table}
    ${C.indexes.join(`
`)}

    ${a.join(`
`)}
    ${h.join(`
`)}

    ${te.join(`
`)}
    ${l.join(`
`)}
    ${le.join(`
`)}
    ${x.join(`
`)}
    ${u.join(`
`)}
    ${ce.join(`
`)}
    ${ne.join(`
`)}
    ${se.join(`
`)}
    ${s.join(`
`)}
    ${i.join(`
`)}

    -- SQL Functions for trigram search
    CREATE OR REPLACE FUNCTION search_nodes_trigram(
      search_text TEXT,
      similarity_threshold REAL DEFAULT 0.1,
      result_limit INTEGER DEFAULT 50
    )
    RETURNS TABLE(
      id UUID,
      node_type TEXT,
      name TEXT,
      summary TEXT,
      attributes JSONB,
      graph TEXT,
      name_embedding VECTOR(768),
      created_at TIMESTAMP,
      updated_at TIMESTAMP,
      similarity_score REAL
    ) AS $$
    BEGIN
      RETURN QUERY
      SELECT
        n.id,
        n.node_type,
        n.name,
        n.summary,
        n.attributes,
        n.graph,
        n.name_embedding,
        n.created_at,
        n.updated_at,
        GREATEST(
          COALESCE(similarity(n.name, search_text), 0),
          COALESCE(similarity(COALESCE(n.summary, ''), search_text), 0)
        ) as similarity_score
      FROM nodes n
      WHERE (
        similarity(n.name, search_text) > similarity_threshold
        OR similarity(COALESCE(n.summary, ''), search_text) > similarity_threshold
      )
      ORDER BY similarity_score DESC
      LIMIT result_limit;
    END;
    $$ LANGUAGE plpgsql;

    CREATE OR REPLACE FUNCTION search_edges_trigram(
      search_text TEXT,
      similarity_threshold REAL DEFAULT 0.1,
      result_limit INTEGER DEFAULT 50
    )
    RETURNS TABLE(
      id UUID,
      source_id UUID,
      destination_id UUID,
      edge_type TEXT,
      fact_text TEXT,
      valid_at TIMESTAMP,
      invalid_at TIMESTAMP,
      recorded_at TIMESTAMP,
      attributes JSONB,
      graph TEXT,
      is_current BOOLEAN,
      provenance_weight_cache REAL,
      provenance_count_cache INTEGER,
      fact_embedding VECTOR(768),
      type_embedding VECTOR(768),
      created_at TIMESTAMP,
      updated_at TIMESTAMP,
      similarity_score REAL
    ) AS $$
    BEGIN
      RETURN QUERY
      SELECT
        e.id,
        e.source_id,
        e.destination_id,
        e.edge_type,
        e.fact_text,
        e.valid_at,
        e.invalid_at,
        e.recorded_at,
        e.attributes,
        e.graph,
        e.is_current,
        e.provenance_weight_cache,
        e.provenance_count_cache,
        e.fact_embedding,
        e.type_embedding,
        e.created_at,
        e.updated_at,
        GREATEST(
          COALESCE(similarity(COALESCE(e.fact_text, ''), search_text), 0),
          COALESCE(similarity(e.edge_type, search_text), 0)
        ) as similarity_score
      FROM edges e
      WHERE (
        similarity(COALESCE(e.fact_text, ''), search_text) > similarity_threshold
        OR similarity(e.edge_type, search_text) > similarity_threshold
      )
      ORDER BY similarity_score DESC
      LIMIT result_limit;
    END;
    $$ LANGUAGE plpgsql;
  `;await e.exec(w)},me=async e=>{let t=V(oe),n=`
    -- Create topic_files table
    ${t.table}
    ${t.indexes.join(`
`)}
  `;await e.exec(n)},he=async e=>{await e.exec(`
    DROP TABLE IF EXISTS topic_files CASCADE;
  `)},ge=async e=>{let t=V(b),n=V(g),r=`
    -- Create activity_sessions table
    ${t.table}
    ${t.indexes.join(`
`)}

    -- Create activities table
    ${n.table}
    ${n.indexes.join(`
`)}

    -- Create indexes for better query performance
    CREATE INDEX IF NOT EXISTS idx_activities_session_id ON activities(session_id);
    CREATE INDEX IF NOT EXISTS idx_activities_type ON activities(type);
    CREATE INDEX IF NOT EXISTS idx_activities_timestamp ON activities(timestamp);
    CREATE INDEX IF NOT EXISTS idx_activity_sessions_status ON activity_sessions(status);
    CREATE INDEX IF NOT EXISTS idx_activity_sessions_start_time ON activity_sessions(start_time);
  `;await e.exec(r)},_e=async e=>{await e.exec(`
    DROP TABLE IF EXISTS activities CASCADE;
    DROP TABLE IF NOT EXISTS activity_sessions CASCADE;
  `)},ve=async e=>{await e.exec(`
    -- Add display_meta column to activities table
    ALTER TABLE activities
    ADD COLUMN IF NOT EXISTS display_meta JSONB;

    -- Add index for faster queries on display_meta
    CREATE INDEX IF NOT EXISTS idx_activities_display_meta ON activities USING gin(display_meta);
  `)},ye=async e=>{await e.exec(`
    -- Remove display_meta column
    ALTER TABLE activities DROP COLUMN IF EXISTS display_meta;
  `)},be=async e=>{await e.exec(`
    -- Add small and large embedding columns to nodes table
    ALTER TABLE nodes
    ADD COLUMN IF NOT EXISTS name_embedding_small vector(384),
    ADD COLUMN IF NOT EXISTS name_embedding_large vector(1536);

    -- Add small and large embedding columns to edges table
    ALTER TABLE edges
    ADD COLUMN IF NOT EXISTS fact_embedding_small vector(384),
    ADD COLUMN IF NOT EXISTS fact_embedding_large vector(1536),
    ADD COLUMN IF NOT EXISTS type_embedding_small vector(384),
    ADD COLUMN IF NOT EXISTS type_embedding_large vector(1536);

    -- Add small and large embedding columns to messages table
    ALTER TABLE messages
    ADD COLUMN IF NOT EXISTS embedding_small vector(384),
    ADD COLUMN IF NOT EXISTS embedding_large vector(1536);
  `)},xe=async e=>{await e.exec(`
    -- Remove small and large embedding columns from nodes table
    ALTER TABLE nodes
    DROP COLUMN IF EXISTS name_embedding_small,
    DROP COLUMN IF EXISTS name_embedding_large;

    -- Remove small and large embedding columns from edges table
    ALTER TABLE edges
    DROP COLUMN IF EXISTS fact_embedding_small,
    DROP COLUMN IF EXISTS fact_embedding_large,
    DROP COLUMN IF EXISTS type_embedding_small,
    DROP COLUMN IF EXISTS type_embedding_large;

    -- Remove small and large embedding columns from messages table
    ALTER TABLE messages
    DROP COLUMN IF EXISTS embedding_small,
    DROP COLUMN IF EXISTS embedding_large;
  `)},Se=async e=>{let t=V(d),n=V(ae),r=V(C),i=V(m),a=V(v),o=`
    -- Create flows table
    ${t.table}
    ${t.indexes.join(`
`)}

    -- Create flow_states table
    ${n.table}
    ${n.indexes.join(`
`)}

    -- Create flow_services table (static catalog)
    ${r.table}
    ${r.indexes.join(`
`)}

    -- Create flow_steps table (static catalog)
    ${i.table}
    ${i.indexes.join(`
`)}

    -- Create flow_connections table
    ${a.table}
    ${a.indexes.join(`
`)}
  `;await e.exec(o)},Ce=async e=>{await e.exec(`
    DROP TABLE IF EXISTS flow_connections CASCADE;
    DROP TABLE IF EXISTS flow_steps CASCADE;
    DROP TABLE IF EXISTS flow_services CASCADE;
    DROP TABLE IF EXISTS flow_states CASCADE;
    DROP TABLE IF EXISTS flows CASCADE;
  `)},we=async e=>{await e.exec(`
		ALTER TABLE flows ADD COLUMN IF NOT EXISTS predefined_flow TEXT;
		CREATE INDEX IF NOT EXISTS flows_predefined_flow_idx ON flows (predefined_flow);
	`);let t=V(S);await e.exec(`
		${t.table}
		${t.indexes.join(`
`)}
	`);for(let t of w)await e.exec(t)},Te=async e=>{await e.exec(`
		DROP TABLE IF EXISTS flow_configs CASCADE;
		ALTER TABLE flows DROP COLUMN IF EXISTS predefined_flow;
		DROP INDEX IF EXISTS flows_predefined_flow_idx;
	`)},Ee=async e=>{await e.exec(`
		CREATE INDEX IF NOT EXISTS messages_conversation_created_idx
			ON messages (conversation_id, created_at);

		CREATE INDEX IF NOT EXISTS messages_conversation_type_created_idx
			ON messages (conversation_id, type, created_at);
	`)},De=async e=>{await e.exec(`
		DROP INDEX IF EXISTS messages_conversation_created_idx;
		DROP INDEX IF EXISTS messages_conversation_type_created_idx;
	`)},Oe=async e=>{await e.exec(`
		ALTER TABLE topics
			ADD COLUMN IF NOT EXISTS agent_id UUID REFERENCES flows(id) ON DELETE SET NULL;

		CREATE INDEX IF NOT EXISTS topics_agent_id_idx ON topics (agent_id);
	`)},ke=async e=>{await e.exec(`
		DROP INDEX IF EXISTS topics_agent_id_idx;
		ALTER TABLE topics DROP COLUMN IF EXISTS agent_id;
	`)},Ae=async e=>{await e.exec(`
		ALTER TABLE topics
			ADD COLUMN IF NOT EXISTS grow_type  TEXT NOT NULL DEFAULT 'knowledge-graph',
			ADD COLUMN IF NOT EXISTS recall_type TEXT NOT NULL DEFAULT 'smart';
	`)},je=async e=>{await e.exec(`
		ALTER TABLE topics
			DROP COLUMN IF EXISTS grow_type,
			DROP COLUMN IF EXISTS recall_type;
	`)},Me=async e=>{await e.exec(`
		ALTER TABLE conversations
			ADD COLUMN IF NOT EXISTS name TEXT,
			ADD COLUMN IF NOT EXISTS agent_flow_id UUID REFERENCES flows(id) ON DELETE SET NULL;

		UPDATE conversations
			SET name = COALESCE(name, title)
			WHERE name IS NULL;

		CREATE INDEX IF NOT EXISTS conversations_agent_flow_id_idx
			ON conversations (agent_flow_id);

		CREATE TABLE IF NOT EXISTS cron_jobs (
			id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
			name TEXT NOT NULL,
			status TEXT NOT NULL DEFAULT 'draft',
			schedule_expression TEXT NOT NULL,
			timezone TEXT NOT NULL,
			action_type TEXT NOT NULL DEFAULT 'agent_chat',
			action_payload JSONB NOT NULL DEFAULT '{}',
			agent_flow_id UUID REFERENCES flows(id) ON DELETE CASCADE,
			conversation_id UUID REFERENCES conversations(id) ON DELETE SET NULL,
			allow_overlap BOOLEAN NOT NULL DEFAULT false,
			last_run_at TIMESTAMP,
			next_run_at TIMESTAMP,
			last_status TEXT NOT NULL DEFAULT 'idle',
			last_error TEXT,
			run_count INTEGER NOT NULL DEFAULT 0,
			metadata JSONB DEFAULT '{}',
			created_at TIMESTAMP DEFAULT NOW() NOT NULL,
			updated_at TIMESTAMP DEFAULT NOW() NOT NULL
		);

		CREATE INDEX IF NOT EXISTS cron_jobs_status_next_run_at_idx
			ON cron_jobs (status, next_run_at);
		CREATE INDEX IF NOT EXISTS cron_jobs_agent_flow_id_idx
			ON cron_jobs (agent_flow_id);
		CREATE INDEX IF NOT EXISTS cron_jobs_conversation_id_idx
			ON cron_jobs (conversation_id);

		CREATE OR REPLACE FUNCTION update_cron_jobs_updated_at()
		RETURNS TRIGGER AS $$
		BEGIN
			NEW.updated_at = NOW();
			RETURN NEW;
		END;
		$$ LANGUAGE plpgsql;

		DROP TRIGGER IF EXISTS cron_jobs_updated_at_trigger ON cron_jobs;
		CREATE TRIGGER cron_jobs_updated_at_trigger
			BEFORE UPDATE ON cron_jobs
			FOR EACH ROW
			EXECUTE FUNCTION update_cron_jobs_updated_at();
	`)},Ne=async e=>{await e.exec(`
		DROP TRIGGER IF EXISTS cron_jobs_updated_at_trigger ON cron_jobs;
		DROP FUNCTION IF EXISTS update_cron_jobs_updated_at();
		DROP TABLE IF EXISTS cron_jobs CASCADE;
		DROP INDEX IF EXISTS conversations_agent_flow_id_idx;
		ALTER TABLE conversations
			DROP COLUMN IF EXISTS agent_flow_id,
			DROP COLUMN IF EXISTS name;
	`)},Pe=async e=>{await e.exec(`
		UPDATE flows
		SET predefined_flow = 'foundation'
		WHERE predefined_flow = 'knowledge-rag';

		UPDATE flow_configs
		SET value = '"foundation"'::jsonb,
			updated_at = NOW()
		WHERE name = 'graphType'
			AND value = '"knowledge-rag"'::jsonb;

		UPDATE flow_configs
		SET value = jsonb_set(value, '{graphType}', '"foundation"'::jsonb, true),
			updated_at = NOW()
		WHERE name = 'unified_config'
			AND type = 'object'
			AND value->>'graphType' = 'knowledge-rag';

		UPDATE flow_configs
		SET value = jsonb_set(
				value,
				'{steps}',
				(
					SELECT jsonb_agg(
						CASE
							WHEN step->>'id' LIKE 'knowledge-rag__%'
								THEN jsonb_set(
									step,
									'{id}',
									to_jsonb(replace(step->>'id', 'knowledge-rag__', 'foundation__')),
									false
								)
							ELSE step
						END
						ORDER BY ordinality
					)
					FROM jsonb_array_elements(value->'steps') WITH ORDINALITY AS items(step, ordinality)
				),
				false
			),
			updated_at = NOW()
		WHERE name = 'unified_config'
			AND type = 'object'
			AND jsonb_typeof(value->'steps') = 'array'
			AND EXISTS (
				SELECT 1
				FROM jsonb_array_elements(value->'steps') AS items(step)
				WHERE step->>'id' LIKE 'knowledge-rag__%'
			);
	`)},Fe=async e=>{await e.exec(`
		UPDATE flows
		SET predefined_flow = 'knowledge-rag'
		WHERE predefined_flow = 'foundation';

		UPDATE flow_configs
		SET value = '"knowledge-rag"'::jsonb,
			updated_at = NOW()
		WHERE name = 'graphType'
			AND value = '"foundation"'::jsonb;

		UPDATE flow_configs
		SET value = jsonb_set(value, '{graphType}', '"knowledge-rag"'::jsonb, true),
			updated_at = NOW()
		WHERE name = 'unified_config'
			AND type = 'object'
			AND value->>'graphType' = 'foundation';

		UPDATE flow_configs
		SET value = jsonb_set(
				value,
				'{steps}',
				(
					SELECT jsonb_agg(
						CASE
							WHEN step->>'id' LIKE 'foundation__%'
								THEN jsonb_set(
									step,
									'{id}',
									to_jsonb(replace(step->>'id', 'foundation__', 'knowledge-rag__')),
									false
								)
							ELSE step
						END
						ORDER BY ordinality
					)
					FROM jsonb_array_elements(value->'steps') WITH ORDINALITY AS items(step, ordinality)
				),
				false
			),
			updated_at = NOW()
		WHERE name = 'unified_config'
			AND type = 'object'
			AND jsonb_typeof(value->'steps') = 'array'
			AND EXISTS (
				SELECT 1
				FROM jsonb_array_elements(value->'steps') AS items(step)
				WHERE step->>'id' LIKE 'foundation__%'
			);
	`)},Ie=async e=>{await e.exec(`
		ALTER TABLE messages
		ADD COLUMN IF NOT EXISTS parts JSONB;
	`)},Le=async e=>{await e.exec(`
		ALTER TABLE messages
		DROP COLUMN IF EXISTS parts;
	`)},H=async e=>{await e.exec(`
		CREATE INDEX IF NOT EXISTS messages_thread_history_search_idx
			ON messages USING gin (
				${O()}
			);
	`)},U=[{id:`initial`,version:1,description:`Initial schema with knowledge graph, conversations, and trigram search`,up:pe},{id:`add_topic_files`,version:2,description:`Add topic_files table for linking files to topics`,up:me,down:he},{id:`add_activity_tracking`,version:3,description:`Add activity_sessions and activities tables for activity tracking`,up:ge,down:_e},{id:`add_display_meta`,version:4,description:`Add display_meta column to activities table for user-friendly rendering`,up:ve,down:ye},{id:`add_multi_size_embeddings`,version:5,description:`Add multi-size embedding support (small 384d, medium 768d, large 1536d)`,up:be,down:xe},{id:`add_flow_builder`,version:6,description:`Add flow builder tables (flows, flow_states, flow_services, flow_steps, flow_connections)`,up:Se,down:Ce},{id:`add_predefined_flow_and_flow_configs`,version:7,description:`Add predefined_flow column to flows and flow_configs table`,up:we,down:Te},{id:`add_message_query_indexes`,version:8,description:`Add conversation/time indexes for separator-first message loading`,up:Ee,down:De},{id:`add_agent_id_to_topics`,version:9,description:`Add agent_id to topics for linking memory zones to agents (nullable — independent topics remain unlinked)`,up:Oe,down:ke},{id:`add_grow_recall_type_to_topics`,version:10,description:`Add grow_type and recall_type to topics — grow_type is immutable (knowledge-graph|structmem), recall_type is mutable per-memory retrieval strategy`,up:Ae,down:je},{id:`add_cron_jobs`,version:11,description:`Add durable agent cron jobs and link conversations to agents`,up:Me,down:Ne},{id:`rename_knowledge_rag_to_foundation`,version:12,description:`Rename predefined knowledge RAG flow records to foundation`,up:Pe,down:Fe},{id:`add_message_parts`,version:13,description:`Add message parts column for canonical role-based message records`,up:Ie,down:Le},{id:`add_message_history_search_index`,version:14,description:`Add full-text index for separator-scoped thread history search`,up:H,down:async e=>{await e.exec(`
		DROP INDEX IF EXISTS messages_thread_history_search_idx;
	`)}},{id:`bound_message_history_search_index`,version:15,description:`Bound thread history tsvector size for large AI2UI messages`,up:async e=>{await e.exec(`DROP INDEX IF EXISTS messages_thread_history_search_idx;`),await H(e)},down:async e=>{await e.exec(`DROP INDEX IF EXISTS messages_thread_history_search_idx;`)}},{id:`add_conversation_mode`,version:16,description:`Add conversation mode so media studios keep their own history apart from chat`,up:async e=>{await e.exec(`
		ALTER TABLE conversations
		ADD COLUMN IF NOT EXISTS mode VARCHAR(32) NOT NULL DEFAULT 'chat';

		CREATE INDEX IF NOT EXISTS conversations_mode_updated_idx
			ON conversations (mode, updated_at DESC);
	`)},down:async e=>{await e.exec(`
		DROP INDEX IF EXISTS conversations_mode_updated_idx;
		ALTER TABLE conversations DROP COLUMN IF EXISTS mode;
	`)}},{id:`add_model_usage`,version:17,description:`Add model_usage for model requests made outside chat replies (pi code, Studio on a computer)`,up:async e=>{await e.exec(`
		CREATE TABLE IF NOT EXISTS model_usage (
			id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
			source TEXT NOT NULL,
			tool TEXT,
			agent_flow_id UUID REFERENCES flows(id) ON DELETE SET NULL,
			session_id TEXT NOT NULL,
			title TEXT NOT NULL DEFAULT '',
			provider TEXT NOT NULL DEFAULT '',
			model TEXT NOT NULL DEFAULT '',
			usage JSONB NOT NULL,
			created_at TIMESTAMP DEFAULT NOW() NOT NULL
		);

		CREATE INDEX IF NOT EXISTS model_usage_created_at_idx
			ON model_usage (created_at);
	`)},down:async e=>{await e.exec(`
		DROP INDEX IF EXISTS model_usage_created_at_idx;
		DROP TABLE IF EXISTS model_usage;
	`)}},{id:`add_model_usage_conversation`,version:18,description:`Add model_usage.conversation_id: the chat pi code worked for, counted in its cost`,up:async e=>{await e.exec(`
		ALTER TABLE model_usage
		ADD COLUMN IF NOT EXISTS conversation_id UUID
			REFERENCES conversations(id) ON DELETE SET NULL;

		CREATE INDEX IF NOT EXISTS model_usage_conversation_idx
			ON model_usage (conversation_id)
			WHERE conversation_id IS NOT NULL;
	`)},down:async e=>{await e.exec(`
		DROP INDEX IF EXISTS model_usage_conversation_idx;
		ALTER TABLE model_usage DROP COLUMN IF EXISTS conversation_id;
	`)}}];U.reduce((e,t)=>(e[t.id]=t,e),{});async function Re(e){await e.exec(`
    CREATE TABLE IF NOT EXISTS _migrations (
      id TEXT PRIMARY KEY,
      version INTEGER NOT NULL,
      description TEXT NOT NULL,
      applied_at TIMESTAMP DEFAULT NOW() NOT NULL
    );
  `)}async function ze(e){return(await e.query(`
    SELECT id FROM _migrations
    ORDER BY version ASC
  `)).rows.map(e=>typeof e==`object`&&e&&`id`in e?`${e.id}`:``)}async function Be(e,t){await e.query(`
    INSERT INTO _migrations (id, version, description)
    VALUES ($1, $2, $3)
    ON CONFLICT (id) DO NOTHING
  `,[t.id,t.version,t.description])}async function Ve(e){await Re(e);let t=await ze(e);for(let i of U)if(t.includes(i.id))n(`⏭️ Migration ${i.id} already applied`);else{n(`Running migration: ${i.id} - ${i.description}`);try{await i.up(e),await Be(e,i),n(`✅ Migration ${i.id} completed successfully`)}catch(e){throw r(`❌ Migration ${i.id} failed:`,e),e}}}var He=[...E.defaultStartParams,`-c`,`shared_buffers=16MB`,`-c`,`maintenance_work_mem=16MB`,`-c`,`min_wal_size=32MB`,`-c`,`max_wal_size=64MB`],Ue={idleAfterWriteMs:6e4,quietMs:5e3,vacuumIntervalMs:9e5},We=/^\s*(?:select|show|explain|values)\b/i,Ge=e=>typeof e!=`string`||!We.test(e),Ke=/(?:^|;)\s*(begin|start\s+transaction|commit|end|abort|rollback(?!\s+to\b))\b/gi,qe=e=>{if(typeof e!=`string`)return null;let t=null;for(let n of e.matchAll(Ke))t=n[1]?.toLowerCase()??null;return t?t===`begin`||t.startsWith(`start`)?`open`:`close`:null},Je=class{database;options;now;inFlight=0;inTransaction=!1;lastActivityAt;lastWriteAt;lastVacuumAt;pending=!1;timer=null;running=null;stopped=!1;constructor(e,t=Ue,n=Date.now){this.database=e,this.options=t,this.now=n;let r=this.now();this.lastActivityAt=r,this.lastWriteAt=r,this.lastVacuumAt=r}track(e,t){if(this.stopped)return t();this.inFlight+=1,this.lastActivityAt=this.now(),Ge(e)&&this.markWritten();let n=qe(e);return t().then(e=>(n&&(this.inTransaction=n===`open`),e),e=>{throw n===`close`&&(this.inTransaction=!1),e}).finally(()=>{--this.inFlight,this.lastActivityAt=this.now()})}markWritten(){this.stopped||(this.pending=!0,this.lastWriteAt=this.now(),this.schedule(this.options.idleAfterWriteMs))}whenIdle(){return this.running??Promise.resolve()}stop(){this.stopped=!0,this.timer&&clearTimeout(this.timer),this.timer=null}schedule(e){this.timer&&clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.runWhenQuiet()},e)}async runWhenQuiet(){if(this.stopped||!this.pending)return;if(this.running){this.schedule(this.options.quietMs);return}let e=this.now(),t=e-this.lastWriteAt;if(t<this.options.idleAfterWriteMs){this.schedule(this.options.idleAfterWriteMs-t);return}let n=e-this.lastActivityAt;if(this.inFlight>0||this.inTransaction||n<this.options.quietMs){this.schedule(Math.max(this.options.quietMs-n,1e3));return}this.running=this.runPass().finally(()=>{this.running=null}),await this.running}async runPass(){this.pending=!1;let n=this.now()-this.lastVacuumAt>=this.options.vacuumIntervalMs;try{n&&(await this.database.exec(`VACUUM`),this.lastVacuumAt=this.now()),await this.database.exec(`CHECKPOINT`),t(`[DB] Idle maintenance: ${n?`VACUUM + `:``}CHECKPOINT done`)}catch(t){e(`[DB] Idle maintenance failed, will retry:`,t),this.markWritten()}}};function Ye(e,t){let n=e.query.bind(e),r=e.exec.bind(e),i=e.transaction.bind(e),a=new Je({exec:r},t);return e.query=((e,t,r)=>a.track(e,()=>n(e,t,r))),e.exec=((e,t)=>a.track(e,()=>r(e,t))),e.transaction=(e=>a.track(void 0,()=>i(e))),a}var W=null,G=null,K=null,q=null;async function J(e){if(G)return G;try{let n=typeof e==`string`?{mode:D.MAIN,dataDir:e}:e||{mode:D.MAIN};if(K=n.mode,n.mode===D.MAIN){let e=new E(n.dataDir||`idb://memorall-db`,{extensions:{vector:j,uuid_ossp:A,pg_trgm:M,idbFastSync:F},startParams:[...He]});await e.waitReady,q=Ye(e),q.markWritten(),W=e,await Ve(e),t(`✅ Database initialized in MAIN mode`)}else throw Error(`PROXY mode should not initialize database here. Use DatabaseServiceProxy instead.`);return G=de(W,{schema:T}),t(`✅ Database initialized successfully in ${n.mode.toUpperCase()} mode`),G}catch(e){throw r(`❌ Database initialization failed:`,e),e}}function Xe(){if(!G)throw Error(`Database not initialized. Call initDB() first.`);return G}function Ze(){if(!W)throw Error(`Database not initialized. Call initDB() first.`);return W}function Y(){return K}function X(){return K===D.MAIN}function Z(){return K===D.PROXY}async function Q(){try{return W?{healthy:!0,test:(await W.query(`SELECT 1 as test`)).rows[0],mode:K}:{healthy:!1,error:`Database not initialized`}}catch(e){return{healthy:!1,error:e instanceof Error?e.message:`Unknown error`,mode:K}}}async function Qe(){q&&=(q.stop(),await q.whenIdle(),null),W&&(await W.close(),W=null,G=null,K=null)}var $e={startListening:()=>void 0,stop:()=>void 0};function $(){return $e}var et=class extends fe{async initializeDatabase(){t(`📚 Initializing database service in "MAIN" mode. Channel: "${this.config.proxyOptions?.channelName}"`);try{await J(this.config);let e=this.config.proxyOptions?.channelName;e&&$().startListening(e),t(`✅ Database service initialized successfully`)}catch(e){throw r(`❌ Database service initialization failed:`,e),e}}hasTable(e){return e in T}getTableNames(){return Object.keys(T)}async getStatus(){let e={initialized:this.initialized,mode:Y(),isMainMode:X(),isProxyMode:Z(),tableCount:Object.keys(T).length,availableTables:this.getTableNames(),healthy:!1,healthCheck:null};if(this.initialized)try{e.healthCheck=await Q(),e.healthy=e.healthCheck.healthy}catch(t){e.healthCheck={healthy:!1,error:t instanceof Error?t.message:`Unknown error`}}return e}getMode(){return Y()}isMainMode(){return X()}isProxyMode(){return Z()}async healthCheck(){try{return await this.ensureInitialized(),(await Q()).healthy}catch(e){return r(`❌ Database health check failed:`,e),!1}}async close(){this.config?.mode===D.MAIN&&this.config.proxyOptions?.channelName&&($().stop(),t(`📡 RPC handler stopped`)),await Qe(),this.initialized=!1,this.initPromise=null,this.config=null,t(`📚 Database service closed`)}async use(e,t){await this.ensureInitialized();let n=Xe(),r=Ze(),i={db:n,schema:T,raw:(e,t)=>r.query(e,t)};return t?.transaction?n.transaction(async t=>e({db:t,schema:T,raw:(e,t)=>r.query(e,t)})):e(i)}};export{et as DatabaseServiceMain};