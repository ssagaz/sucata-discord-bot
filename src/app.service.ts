import { Injectable } from '@nestjs/common';
import { Context, SlashCommand, SlashCommandContext, Modal, ModalContext, Ctx } from 'necord';
import { TextDisplayBuilder, ActionRowBuilder, ModalBuilder, TextInputBuilder, ContainerBuilder, ComponentType, UserSelectMenuBuilder, ButtonStyle, MessageFlags } from 'discord.js';
import { MetaforgeHelper } from './helpers/metaforge.helper';
import { EnvService } from './env/env.service';
import { IEventData, IMetaforgeApiResponse, IProcessedEventsData } from './helpers/metaforge.interface';
import { RestOrArray } from 'discord.js';
@Injectable()
export class AppService {

  constructor(
    private envService: EnvService,
    private metaforgeHelper: MetaforgeHelper
  ) { }

  @SlashCommand({
    name: 'ping',
    description: 'Ping command!'
  })
  public async onPing(@Context() [interaction]: SlashCommandContext) {

    return interaction.reply({ content: 'Pong!' });

  }

  @SlashCommand({
    name: 'eventos',
    description: 'Eventos ativos e proximos eventos!'
  })
  async onEvents(@Context() [interaction]: SlashCommandContext) {

    const eventsData = await this.metaforgeHelper.getEventsData();

    console.log(eventsData)

    const setupDisplayComponents: any = (eventsData: IProcessedEventsData, shareNextEvents) => {

      const actualEventsBuilders: ((builder: TextDisplayBuilder) => TextDisplayBuilder)[] = [];

      actualEventsBuilders.push((textDisplay: TextDisplayBuilder) =>
        textDisplay.setContent("**Eventos Ativos:**")
      );

      eventsData.activeEvents.forEach((event) => {
        actualEventsBuilders.push(
          (textDisplay: TextDisplayBuilder) =>
            textDisplay.setContent(`Evento: ${event.name}`),
          (textDisplay: TextDisplayBuilder) =>
            textDisplay.setContent(`Mapa: ${event.map}`),
          (textDisplay: TextDisplayBuilder) =>
            textDisplay.setContent(`Inicio: ${event.startTime}`),
          (textDisplay: TextDisplayBuilder) =>
            textDisplay.setContent(`Fim: ${event.endTime}`),
          (textDisplay: TextDisplayBuilder) =>
            textDisplay.setContent(`Tempo Restante: ${event.timeRemaining}`),
          (textDisplay: TextDisplayBuilder) =>
            textDisplay.setContent(`—`)
        );
      });

      const nextEventsBuilders: ((builder: TextDisplayBuilder) => TextDisplayBuilder)[] = [];

      nextEventsBuilders.push((textDisplay: TextDisplayBuilder) =>
        textDisplay.setContent("**Próximos Eventos:**")
      );

      eventsData.nextEvents.forEach((event) => {
        nextEventsBuilders.push(
          (textDisplay: TextDisplayBuilder) =>
            textDisplay.setContent(`Evento: ${event.name}`),
          (textDisplay: TextDisplayBuilder) =>
            textDisplay.setContent(`Mapa: ${event.map}`),
          (textDisplay: TextDisplayBuilder) =>
            textDisplay.setContent(`Inicio: ${event.startTime}`),
          (textDisplay: TextDisplayBuilder) =>
            textDisplay.setContent(`Fim: ${event.endTime}`),
          (textDisplay: TextDisplayBuilder) =>
            textDisplay.setContent(`—`)
        );
      });

      return {
        activeEvents: actualEventsBuilders,
        nextEvents: nextEventsBuilders
      };

    };

    const containerConfig = new ContainerBuilder({})
                            .setAccentColor(0xCB6D51)
                            .addTextDisplayComponents(
                              setupDisplayComponents(eventsData).activeEvents
                            )
                            .addSeparatorComponents((separator) => separator)
                            .addTextDisplayComponents(
                              setupDisplayComponents(eventsData).nextEvents
                            )

    return await interaction.reply({
      content: '',
      flags: MessageFlags.IsComponentsV2,
      components: [
        containerConfig
      ]
    })

  }

}