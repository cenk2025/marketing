'use server';

import { createClient } from '@/lib/supabase/server';
import { callDeepSeek } from '@/lib/deepseek';
import {
  copywritingPrompt,
  coldEmailPrompt,
  emailSequencePrompt,
  socialContentPrompt,
  adCreativePrompt,
  paidAdsPrompt,
  seoAuditPrompt,
  contentStrategyPrompt,
  pageCroPrompt,
  customerResearchPrompt,
  competitorProfilingPrompt,
  pricingStrategyPrompt,
  launchStrategyPrompt,
  marketingIdeasPrompt,
  leadMagnetsPrompt,
  type ProjectContext,
} from './prompts';
import { getTool } from './registry';

type Inputs = Record<string, string>;

function buildPrompt(slug: string, ctx: ProjectContext | null, inputs: Inputs) {
  switch (slug) {
    case 'copywriting':
      return copywritingPrompt(ctx, inputs as any);
    case 'cold-email':
      return coldEmailPrompt(ctx, inputs as any);
    case 'email-sequence':
      return emailSequencePrompt(ctx, inputs as any);
    case 'social-content':
      return socialContentPrompt(ctx, inputs as any);
    case 'ad-creative':
      return adCreativePrompt(ctx, inputs as any);
    case 'paid-ads':
      return paidAdsPrompt(ctx, inputs as any);
    case 'seo-audit':
      return seoAuditPrompt(ctx, inputs as any);
    case 'content-strategy':
      return contentStrategyPrompt(ctx, inputs as any);
    case 'page-cro':
      return pageCroPrompt(ctx, inputs as any);
    case 'customer-research':
      return customerResearchPrompt(ctx, inputs as any);
    case 'competitor-profiling':
      return competitorProfilingPrompt(ctx, inputs as any);
    case 'pricing-strategy':
      return pricingStrategyPrompt(ctx, inputs as any);
    case 'launch-strategy':
      return launchStrategyPrompt(ctx, inputs as any);
    case 'marketing-ideas':
      return marketingIdeasPrompt(ctx, inputs as any);
    case 'lead-magnets':
      return leadMagnetsPrompt(ctx, inputs as any);
    default:
      throw new Error(`Tuntematon työkalu: ${slug}`);
  }
}

export interface RunToolResult {
  ok: boolean;
  error?: string;
  runId?: string;
  output?: string;
}

export async function runTool(
  slug: string,
  inputs: Inputs,
  projectId: string | null,
): Promise<RunToolResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: 'Sisäänkirjautuminen vaaditaan.' };

  const tool = getTool(slug);
  if (!tool) return { ok: false, error: 'Tuntematon työkalu.' };

  // Load project context if provided
  let ctx: ProjectContext | null = null;
  if (projectId) {
    const { data: project } = await supabase
      .from('projects')
      .select('*')
      .eq('id', projectId)
      .eq('user_id', user.id)
      .maybeSingle();
    if (project) ctx = project as ProjectContext;
  }

  const { system, user: userPrompt } = buildPrompt(slug, ctx, inputs);

  let output: string;
  try {
    output = await callDeepSeek({ system, user: userPrompt });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'AI-kutsu epäonnistui.';
    return { ok: false, error: msg };
  }

  // Build a sensible title from the most distinctive input
  const titleSrc =
    inputs.keyMessage ||
    inputs.topic ||
    inputs.goal ||
    inputs.url ||
    inputs.competitorUrl ||
    inputs.useCase ||
    inputs.recipientRole ||
    tool.name;
  const title = titleSrc.slice(0, 80);

  const { data: insertData, error: insertErr } = await supabase
    .from('tool_runs')
    .insert({
      user_id: user.id,
      project_id: projectId,
      tool_slug: slug,
      title,
      input: inputs,
      output,
    })
    .select('id')
    .single();

  if (insertErr) {
    return { ok: true, output, error: `Tallennus epäonnistui: ${insertErr.message}` };
  }

  return { ok: true, runId: insertData?.id, output };
}
