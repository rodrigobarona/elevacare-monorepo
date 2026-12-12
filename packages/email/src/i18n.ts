import { LEGAL_ENTITY, LEGAL_ENTITY_LINE } from "@eleva/config/legal-entity"

export type EmailLocale = "en" | "pt" | "es"

const translations = {
  en: {
    booking: {
      expertCancelledSubtitle:
        "This session was cancelled. The time is free again in your calendar, and the attached invite removes it.",
      bookNewTimeCta: "Book a new time",
      expertCancelledByYouSubtitle: (refunded: boolean) =>
        `You cancelled this session.${refunded ? " The member is refunded in full." : ""} The member has been told and the time is free again.`,
      cancelledByExpertSubject: (expert: string) =>
        `${expert} had to cancel your session`,
      cancelledByExpertSubtitle: (expert: string, refunded: boolean) =>
        `${expert} had to cancel this session. We're sorry for the change.${refunded ? " You get a full refund of what you paid. It goes back to the way you paid, usually within 5 to 10 business days." : ""} You can book a new time whenever suits you.`,
      expertRescheduledSubtitle:
        "This session has a new time. The updated invite is attached.",
      expertReminder24hSubtitle: "You have a session in 24 hours.",
      expertReminder1hSubtitle: "You have a session in 1 hour.",
      expertRequestDeclinedSubtitle:
        "You declined this request. The member gets a full refund and the time is free again.",
      expertRequestExpiredSubtitle:
        "This request was not answered in time. The member gets a full refund and the time is free again.",
      greeting: (name: string) => `Hello ${name},`,
      confirmedTitle: "Booking confirmed",
      confirmedSubtitle:
        "Your session is booked. The calendar invite is attached.",
      requestedTitle: "Booking request sent",
      requestedSubtitle:
        "The expert has 24 hours, or until the session if sooner, to accept. You will not get a join link until they accept. A decline or timeout refunds 100%.",
      requestAcceptedTitle: "Booking request accepted",
      requestAcceptedSubtitle:
        "The expert accepted your request. The calendar invite is attached.",
      requestDeclinedTitle: "Booking request declined",
      requestDeclinedSubtitle:
        "The expert declined this request. A full refund is on the way and the slot is free again.",
      requestExpiredTitle: "Booking request expired",
      requestExpiredSubtitle:
        "The expert did not respond in time. A full refund is on the way and the slot is free again.",
      expertRequestedTitle: "New booking request",
      expertRequestedSubtitle:
        "A member asked to book. Accept or decline within 24 hours, or before the session if that is sooner.",
      rescheduledTitle: "Booking Rescheduled",
      rescheduledSubtitle:
        "A session has been rescheduled. The updated calendar invite is attached.",
      cancelledTitle: "Booking Cancelled",
      cancelledSubtitle:
        "A session has been cancelled. The cancellation invite is attached to remove it from your calendar.",
      reminder24hTitle: "Session reminder (24 h)",
      reminder24hSubtitle: "Your session is in 24 hours.",
      reminder1hTitle: "Session reminder (1 h)",
      reminder1hSubtitle: "Your session is in 1 hour.",
      icsHintAdd:
        "Open the attached .ics file to add this event to your calendar.",
      icsHintUpdate:
        "Open the attached .ics file to update the event in your calendar.",
      icsHintRemove:
        "Open the attached .ics file to remove this event from your calendar.",
      joinCta: "Join session",
      joinHint:
        "You can join from Eleva up to 15 minutes before your session starts.",
      expertConfirmedTitle: "New booking",
      expertConfirmedSubtitle:
        "A member booked a session with you. The calendar invite is attached.",
      activateHint:
        "Want to save this session to your Space? Create your Eleva account.",
      activateCta: "Create account",
      calendarCta: "Open calendar",
      phoneCallNotice: (phone: string) =>
        `Your expert will call you on ${phone} at the session time.`,
      phoneCallNoticeNoNumber:
        "Your expert will call you on the number you gave when booking.",
      urgentHelpTitle: "Need urgent help?",
      urgentHelp:
        "If something cannot wait, call {emergency}: free, day and night, anywhere in the EU.",
      urgentHelpNational:
        "In Portugal, SNS 24 ({sns24}) gives health advice by phone, and {prevention1411} is the free, 24-hour line for anyone thinking about suicide or worried about someone. In Spain, that line is {linea024}.",
      openInMaps: "Open in Maps",
      videoCall: "Video call",
      phoneCall: "Phone call",
    },
    invoice: {
      blockedTitle: "Platform-fee invoice recorded",
      blockedSubtitle:
        "We recorded this platform fee, but a fiscal document has not been issued yet.",
      skippedTitle: "No platform-fee invoice needed",
      skippedSubtitle: "This payment did not require a platform-fee invoice.",
      pendingTitle: "Platform-fee invoice waiting",
      pendingSubtitle:
        "We are waiting on tax details before this platform-fee invoice can be issued.",
      greeting: (name: string) => `Hello ${name},`,
      reasons: {
        toconline_v1_auto_finalize_blocked:
          "Issuing is paused until fiscal documents are enabled.",
        zero_fee: "There was no platform fee on this payment.",
        iva_lookup_unavailable: "Tax details are not available yet.",
        generic: "We will retry automatically. No action is needed from you.",
        genericSkipped: "No fiscal document was created for this payment.",
      },
    },
    payment: {
      failedTitle: "Payment could not be completed",
      failedSubtitle:
        "We could not complete this session payment. You can try again from your booking.",
      receiptTitle: "Payment received",
      receiptSubtitle: "We received your payment for this session.",
    },
    partner: {
      approvedTitle: "Your licence is verified",
      approvedSubtitle:
        "Thank you. We checked your licence and members can now find your profile.",
      needsChangesTitle: "We need a change to your licence details",
      needsChangesSubtitle:
        "We could not finish checking your licence. Please update your details and send them again.",
      rejectedTitle: "We could not verify your licence",
      rejectedSubtitle:
        "We checked your details and could not verify them, so your profile is not public. If something looks wrong, update them and send them again.",
      reasonLabel: "What we found",
      cta: "Review your licence",
    },
    clinic: {
      verifiedTitle: "Your clinic is verified",
      verifiedSubtitle:
        "Thank you. We found your clinic's legal name and tax number in the public register.",
      needsChangesTitle: "We need a change to your clinic's legal details",
      needsChangesSubtitle:
        "We could not finish checking your clinic. Please correct the details and send them again.",
      rejectedTitle: "We could not verify your clinic",
      rejectedSubtitle:
        "We checked the details you sent and could not confirm them. If something looks wrong, correct them and send them again.",
      clinicLabel: "Clinic",
      reasonLabel: "What we found",
      needsChangesStillVerifiedSubtitle:
        "We could not finish checking the new details you sent. Please correct them and send them again. Your clinic stays verified with the details we checked before.",
      rejectedStillVerifiedTitle:
        "We could not confirm your clinic's new details",
      rejectedStillVerifiedSubtitle:
        "We checked the new details you sent and could not confirm them. Your clinic stays verified with the details we checked before. If your legal details have changed, send the new ones from the Verification page.",
      ctaCorrect: "Correct your details",
      ctaSee: "See your clinic's verification",
      yourClinic: "your clinic",
      why: (clinic: string) =>
        `You received this email because you are an owner or admin of ${clinic} on Eleva Care.`,
    },
    team: {
      joinedTitle: (name: string) => `${name} joined your clinic`,
      joinedExpert: (name: string, clinic: string) =>
        `${name} accepted your invitation and is now an expert at ${clinic}. They take a seat on your plan when they publish their first service.`,
      joinedAdmin: (name: string, clinic: string) =>
        `${name} accepted your invitation and is now an admin of ${clinic}. Admins manage the team, the clinic profile and billing.`,
      leftTitle: (name: string) => `${name} left your clinic`,
      leftBody: (name: string, clinic: string) =>
        `${name} left ${clinic} and no longer has access to it. Their Eleva Care account stays as it is.`,
      leftServices: (count: number) =>
        count === 1
          ? "Their published service was taken off your clinic's pages, so their seat is free again."
          : `Their ${count} published services were taken off your clinic's pages, so their seat is free again.`,
      removedTitle: (clinic: string) => `You're no longer part of ${clinic}`,
      removedBody: (clinic: string) =>
        `You no longer have access to ${clinic}'s workspace on Eleva Care. Your Eleva Care account and your Space stay just as they are.`,
      removedServices: (count: number) =>
        count === 1
          ? "Your service in the clinic was taken off its pages."
          : `Your ${count} services in the clinic were taken off its pages.`,
      removedHelp:
        "If you think this is a mistake, please talk to the clinic directly.",
      personLabel: "Person",
      roleLabel: "Role",
      roleExpert: "Expert",
      roleAdmin: "Admin",
      ctaTeam: "Open your team",
      ctaEleva: "Open Eleva Care",
      someone: "Someone",
      theClinic: "the clinic",
      removedWhy: (clinic: string) =>
        `You received this email because you were part of ${clinic} on Eleva Care.`,
    },
    payout: {
      paidTitle: "Payout sent",
      paidSubtitle: "Your payout is on the way to your bank account.",
      approvalTitle: "Payout needs approval",
      approvalSubtitle:
        "A payout is waiting for staff review before it is sent.",
    },
    crm: {
      followUpDueTitle: "Follow-ups due",
      followUpDueBody: (count: number) =>
        count === 1
          ? "1 member follow-up is due. Open Relationships to review it."
          : `${count} member follow-ups are due. Open Relationships to review them.`,
    },
    labels: {
      expert: "Expert",
      free: "Free",
      member: "Member",
      service: "Service",
      dateTime: "Date & Time",
      mode: "Mode",
      location: "Location",
      previous: "Previous",
      newTime: "New Time",
      wasScheduled: "Was scheduled",
      status: "Status",
      reference: "Reference",
      reason: "Reason",
      amount: "Amount",
      cancellationPolicy: "Cancellation policy",
      refund: "Refund",
      email: "Email",
      phone: "Phone",
      duration: "Duration",
      timezone: "Timezone",
      language: "Language",
      country: "Country",
      price: "Price",
    },
    subject: {
      clinicVerified: "Your clinic is verified",
      clinicNeedsChanges: "We need a change to your clinic's legal details",
      clinicRejected: "We could not verify your clinic",
      clinicRejectedStillVerified:
        "We could not confirm your clinic's new details",
      partnerApproved: "Your licence is verified",
      partnerNeedsChanges: "We need a change to your licence details",
      partnerRejected: "We could not verify your licence",
      newBooking: (member: string, date: string) =>
        `New booking: ${member} — ${date}`,
      requested: (member: string, date: string) =>
        `Booking request: ${member} — ${date}`,
      requestAccepted: (member: string, date: string) =>
        `Request accepted: ${member} — ${date}`,
      requestDeclined: (member: string, date: string) =>
        `Request declined: ${member} — ${date}`,
      requestExpired: (member: string, date: string) =>
        `Request expired: ${member} — ${date}`,
      rescheduled: (member: string, date: string) =>
        `Rescheduled: ${member} — ${date}`,
      cancelled: (member: string, date: string) =>
        `Cancelled: ${member} — ${date}`,
      reminder24h: (member: string, date: string) =>
        `Reminder (24 h): ${member} — ${date}`,
      reminder1h: (member: string, date: string) =>
        `Reminder (1 h): ${member} — ${date}`,
      invoiceBlocked: "Platform-fee invoice could not be issued yet",
      invoiceSkipped: "No platform-fee invoice for this payment",
      invoicePending: "Platform-fee invoice is waiting on tax details",
      paymentFailed: "Payment could not be completed",
      paymentReceipt: "Payment received",
      payoutPaid: "Payout sent",
      payoutApprovalRequired: "Payout needs approval",
    },
    modes: {
      online: "Video",
      in_person: "In person",
      phone: "Phone",
    },
    layout: {
      tagline: "Care, clearly organized",
      location: `Eleva Care is operated by ${LEGAL_ENTITY_LINE} · ${LEGAL_ENTITY.supportEmail}`,
      footer:
        "You received this email because you have an active account on Eleva Care.",
    },
  },
  pt: {
    booking: {
      expertCancelledSubtitle:
        "Esta sessão foi cancelada. O horário volta a estar livre no seu calendário, e o convite em anexo remove-a.",
      bookNewTimeCta: "Marcar novo horário",
      expertCancelledByYouSubtitle: (refunded: boolean) =>
        `Cancelou esta sessão.${refunded ? " O membro recebe o reembolso total." : ""} O membro foi avisado e o horário volta a estar livre.`,
      cancelledByExpertSubject: (expert: string) =>
        `${expert} teve de cancelar a sua sessão`,
      cancelledByExpertSubtitle: (expert: string, refunded: boolean) =>
        `${expert} teve de cancelar esta sessão. Lamentamos a alteração.${refunded ? " Recebe o reembolso total do que pagou, pelo mesmo meio de pagamento, normalmente em 5 a 10 dias úteis." : ""} Pode marcar um novo horário quando quiser.`,
      expertRescheduledSubtitle:
        "Esta sessão tem um novo horário. O convite atualizado segue em anexo.",
      expertReminder24hSubtitle: "Tem uma sessão daqui a 24 horas.",
      expertReminder1hSubtitle: "Tem uma sessão daqui a 1 hora.",
      expertRequestDeclinedSubtitle:
        "Recusou este pedido. O membro recebe o reembolso total e o horário volta a estar livre.",
      expertRequestExpiredSubtitle:
        "Este pedido não teve resposta a tempo. O membro recebe o reembolso total e o horário volta a estar livre.",
      greeting: (name: string) => `Olá ${name},`,
      confirmedTitle: "Marcação confirmada",
      confirmedSubtitle:
        "A sua sessão está marcada. O convite de calendário está em anexo.",
      requestedTitle: "Pedido de reserva enviado",
      requestedSubtitle:
        "O especialista tem 24 horas, ou até à sessão se for mais cedo, para aceitar. Só recebe o link de entrada depois da aceitação. Uma recusa ou o fim do prazo devolve 100%.",
      requestAcceptedTitle: "Pedido de reserva aceite",
      requestAcceptedSubtitle:
        "O especialista aceitou o seu pedido. O convite de calendário está em anexo.",
      requestDeclinedTitle: "Pedido de reserva recusado",
      requestDeclinedSubtitle:
        "O especialista recusou este pedido. O reembolso total está a caminho e o horário ficou livre.",
      requestExpiredTitle: "Pedido de reserva expirado",
      requestExpiredSubtitle:
        "O especialista não respondeu a tempo. O reembolso total está a caminho e o horário ficou livre.",
      expertRequestedTitle: "Novo pedido de reserva",
      expertRequestedSubtitle:
        "Um membro pediu para marcar. Aceite ou recuse em 24 horas, ou antes da sessão se for mais cedo.",
      rescheduledTitle: "Marcação Reagendada",
      rescheduledSubtitle:
        "Uma sessão foi reagendada. O convite de calendário atualizado está em anexo.",
      cancelledTitle: "Marcação Cancelada",
      cancelledSubtitle:
        "Uma sessão foi cancelada. O convite de cancelamento está em anexo para remover do seu calendário.",
      reminder24hTitle: "Lembrete de sessão (24 h)",
      reminder24hSubtitle: "A sua sessão é daqui a 24 horas.",
      reminder1hTitle: "Lembrete de sessão (1 h)",
      reminder1hSubtitle: "A sua sessão é daqui a 1 hora.",
      icsHintAdd:
        "Abra o ficheiro .ics em anexo para adicionar este evento ao seu calendário.",
      icsHintUpdate:
        "Abra o ficheiro .ics em anexo para atualizar o evento no seu calendário.",
      icsHintRemove:
        "Abra o ficheiro .ics em anexo para remover este evento do seu calendário.",
      joinCta: "Entrar na sessão",
      joinHint:
        "Pode entrar pela Eleva até 15 minutos antes do início da sua sessão.",
      expertConfirmedTitle: "Nova marcação",
      expertConfirmedSubtitle:
        "Um membro marcou uma sessão consigo. O convite de calendário está em anexo.",
      activateHint:
        "Quer guardar esta sessão no seu Space? Crie a sua conta Eleva.",
      activateCta: "Criar conta",
      calendarCta: "Abrir calendário",
      phoneCallNotice: (phone: string) =>
        `O seu especialista vai ligar-lhe para ${phone} à hora da sessão.`,
      phoneCallNoticeNoNumber:
        "O seu especialista vai ligar-lhe para o número que indicou na reserva.",
      urgentHelpTitle: "Precisa de ajuda urgente?",
      urgentHelp:
        "Se não puder esperar, ligue {emergency}: gratuito, de dia e de noite, em toda a UE.",
      urgentHelpNational:
        "Em Portugal, o SNS 24 ({sns24}) dá aconselhamento de saúde por telefone, e o {prevention1411} é a linha gratuita, aberta a qualquer hora, para quem pensa em suicídio ou está preocupado com alguém. Em Espanha, essa linha é o {linea024}.",
      openInMaps: "Abrir no Maps",
      videoCall: "Videochamada",
      phoneCall: "Chamada telefónica",
    },
    invoice: {
      blockedTitle: "Taxa de plataforma registada",
      blockedSubtitle:
        "Registámos esta taxa de plataforma, mas o documento fiscal ainda não foi emitido.",
      skippedTitle: "Não foi necessária fatura da taxa de plataforma",
      skippedSubtitle:
        "Este pagamento não exigiu uma fatura da taxa de plataforma.",
      pendingTitle: "Fatura da taxa de plataforma em espera",
      pendingSubtitle:
        "Estamos a aguardar dados fiscais antes de emitir esta fatura da taxa de plataforma.",
      greeting: (name: string) => `Olá ${name},`,
      reasons: {
        toconline_v1_auto_finalize_blocked:
          "A emissão está pausada até os documentos fiscais estarem ativos.",
        zero_fee: "Este pagamento não teve taxa de plataforma.",
        iva_lookup_unavailable: "Os dados fiscais ainda não estão disponíveis.",
        generic:
          "Vamos tentar novamente automaticamente. Não precisa de fazer nada.",
        genericSkipped: "Não foi criado documento fiscal para este pagamento.",
      },
    },
    payment: {
      failedTitle: "O pagamento não foi concluído",
      failedSubtitle:
        "Não foi possível concluir o pagamento desta sessão. Pode tentar novamente a partir da marcação.",
      receiptTitle: "Pagamento recebido",
      receiptSubtitle: "Recebemos o pagamento desta sessão.",
    },
    partner: {
      approvedTitle: "A sua cédula está verificada",
      approvedSubtitle:
        "Obrigado. Verificámos a sua cédula e os membros já podem encontrar o seu perfil.",
      needsChangesTitle: "Precisamos de uma alteração nos dados da sua cédula",
      needsChangesSubtitle:
        "Não conseguimos concluir a verificação da sua cédula. Atualize os seus dados e envie-os novamente.",
      rejectedTitle: "Não conseguimos verificar a sua cédula",
      rejectedSubtitle:
        "Verificámos os seus dados e não os conseguimos confirmar, por isso o seu perfil não está público. Se algo não estiver certo, atualize-os e envie-os novamente.",
      reasonLabel: "O que encontrámos",
      cta: "Rever a sua cédula",
    },
    clinic: {
      verifiedTitle: "A sua clínica está verificada",
      verifiedSubtitle:
        "Obrigado. Encontrámos a denominação social e o NIF da sua clínica no registo público.",
      needsChangesTitle:
        "Precisamos de uma alteração nos dados legais da sua clínica",
      needsChangesSubtitle:
        "Não conseguimos concluir a verificação da sua clínica. Corrija os dados e envie-os novamente.",
      rejectedTitle: "Não conseguimos verificar a sua clínica",
      rejectedSubtitle:
        "Verificámos os dados que enviou e não os conseguimos confirmar. Se algo não estiver certo, corrija-os e envie-os novamente.",
      clinicLabel: "Clínica",
      reasonLabel: "O que encontrámos",
      needsChangesStillVerifiedSubtitle:
        "Não conseguimos concluir a verificação dos novos dados que enviou. Corrija-os e envie-os novamente. A sua clínica continua verificada com os dados que confirmámos antes.",
      rejectedStillVerifiedTitle:
        "Não conseguimos confirmar os novos dados da sua clínica",
      rejectedStillVerifiedSubtitle:
        "Verificámos os novos dados que enviou e não os conseguimos confirmar. A sua clínica continua verificada com os dados que confirmámos antes. Se os dados legais mudaram, envie os novos na página Verificação.",
      ctaCorrect: "Corrigir os dados",
      ctaSee: "Ver a verificação da clínica",
      yourClinic: "a sua clínica",
      why: (clinic: string) =>
        `Recebeu este email porque é titular ou administra ${clinic} na Eleva Care.`,
    },
    team: {
      joinedTitle: (name: string) => `${name} juntou-se à sua clínica`,
      joinedExpert: (name: string, clinic: string) =>
        `${name} aceitou o seu convite e é agora especialista em ${clinic}. Passa a ocupar um lugar no seu plano quando publicar o primeiro serviço.`,
      joinedAdmin: (name: string, clinic: string) =>
        `${name} aceitou o seu convite e passa a administrar ${clinic}. Quem administra gere a equipa, o perfil da clínica e a faturação.`,
      leftTitle: (name: string) => `${name} saiu da sua clínica`,
      leftBody: (name: string, clinic: string) =>
        `${name} saiu de ${clinic} e deixou de ter acesso à clínica. A conta Eleva Care de ${name} mantém-se como está.`,
      leftServices: (count: number) =>
        count === 1
          ? "O serviço publicado foi retirado das páginas da sua clínica, por isso o lugar ficou livre."
          : `Os ${count} serviços publicados foram retirados das páginas da sua clínica, por isso o lugar ficou livre.`,
      removedTitle: (clinic: string) => `Já não faz parte de ${clinic}`,
      removedBody: (clinic: string) =>
        `Já não tem acesso à área de trabalho de ${clinic} na Eleva Care. A sua conta Eleva Care e o seu Espaço mantêm-se como estão.`,
      removedServices: (count: number) =>
        count === 1
          ? "O seu serviço na clínica foi retirado das páginas dela."
          : `Os seus ${count} serviços na clínica foram retirados das páginas dela.`,
      removedHelp:
        "Se acha que isto é um engano, fale diretamente com a clínica.",
      personLabel: "Pessoa",
      roleLabel: "Função",
      roleExpert: "Especialista",
      roleAdmin: "Administração",
      ctaTeam: "Abrir a equipa",
      ctaEleva: "Abrir a Eleva Care",
      someone: "Alguém",
      theClinic: "a clínica",
      removedWhy: (clinic: string) =>
        `Recebeu este email porque fazia parte de ${clinic} na Eleva Care.`,
    },
    payout: {
      paidTitle: "Pagamento enviado",
      paidSubtitle: "O seu payout está a caminho da conta bancária.",
      approvalTitle: "Payout precisa de aprovação",
      approvalSubtitle:
        "Um payout está à espera de revisão da equipa antes de ser enviado.",
    },
    crm: {
      followUpDueTitle: "Acompanhamentos pendentes",
      followUpDueBody: (count: number) =>
        count === 1
          ? "Tem 1 acompanhamento de membro pendente. Abra Relações para o rever."
          : `Tem ${count} acompanhamentos de membros pendentes. Abra Relações para os rever.`,
    },
    labels: {
      expert: "Especialista",
      free: "Gratuita",
      member: "Membro",
      service: "Serviço",
      dateTime: "Data e Hora",
      mode: "Modalidade",
      location: "Localização",
      previous: "Anterior",
      newTime: "Novo Horário",
      wasScheduled: "Estava agendada",
      status: "Estado",
      reference: "Referência",
      reason: "Motivo",
      amount: "Montante",
      cancellationPolicy: "Política de cancelamento",
      refund: "Reembolso",
      email: "Email",
      phone: "Telefone",
      duration: "Duração",
      timezone: "Fuso horário",
      language: "Idioma",
      country: "País",
      price: "Preço",
    },
    subject: {
      clinicVerified: "A sua clínica está verificada",
      clinicNeedsChanges:
        "Precisamos de uma alteração nos dados legais da sua clínica",
      clinicRejected: "Não conseguimos verificar a sua clínica",
      clinicRejectedStillVerified:
        "Não conseguimos confirmar os novos dados da sua clínica",
      partnerApproved: "A sua cédula está verificada",
      partnerNeedsChanges:
        "Precisamos de uma alteração nos dados da sua cédula",
      partnerRejected: "Não conseguimos verificar a sua cédula",
      newBooking: (member: string, date: string) =>
        `Nova marcação: ${member} — ${date}`,
      requested: (member: string, date: string) =>
        `Pedido de reserva: ${member} — ${date}`,
      requestAccepted: (member: string, date: string) =>
        `Pedido aceite: ${member} — ${date}`,
      requestDeclined: (member: string, date: string) =>
        `Pedido recusado: ${member} — ${date}`,
      requestExpired: (member: string, date: string) =>
        `Pedido expirado: ${member} — ${date}`,
      rescheduled: (member: string, date: string) =>
        `Reagendada: ${member} — ${date}`,
      cancelled: (member: string, date: string) =>
        `Cancelada: ${member} — ${date}`,
      reminder24h: (member: string, date: string) =>
        `Lembrete (24 h): ${member} — ${date}`,
      reminder1h: (member: string, date: string) =>
        `Lembrete (1 h): ${member} — ${date}`,
      invoiceBlocked:
        "A fatura da taxa de plataforma ainda não pôde ser emitida",
      invoiceSkipped: "Não há fatura da taxa de plataforma para este pagamento",
      invoicePending: "A fatura da taxa de plataforma aguarda dados fiscais",
      paymentFailed: "O pagamento não foi concluído",
      paymentReceipt: "Pagamento recebido",
      payoutPaid: "Pagamento enviado",
      payoutApprovalRequired: "Payout precisa de aprovação",
    },
    modes: {
      online: "Vídeo",
      in_person: "Presencial",
      phone: "Telefone",
    },
    layout: {
      tagline: "Cuidado, organizado com clareza",
      location: `A Eleva Care é operada por ${LEGAL_ENTITY_LINE} · ${LEGAL_ENTITY.supportEmail}`,
      footer: "Recebeu este email porque tem uma conta ativa na Eleva Care.",
    },
  },
  es: {
    booking: {
      expertCancelledSubtitle:
        "Esta sesión se ha cancelado. El horario vuelve a estar libre en su calendario, y la invitación adjunta la elimina.",
      bookNewTimeCta: "Reservar nuevo horario",
      expertCancelledByYouSubtitle: (refunded: boolean) =>
        `Ha cancelado esta sesión.${refunded ? " El miembro recibe el reembolso íntegro." : ""} Hemos avisado al miembro y el horario vuelve a estar libre.`,
      cancelledByExpertSubject: (expert: string) =>
        `${expert} ha tenido que cancelar tu sesión`,
      cancelledByExpertSubtitle: (expert: string, refunded: boolean) =>
        `${expert} ha tenido que cancelar esta sesión. Sentimos el cambio.${refunded ? " Recibes el reembolso íntegro de lo que pagaste, por el mismo medio de pago, normalmente en 5 a 10 días hábiles." : ""} Puedes reservar un nuevo horario cuando quieras.`,
      expertRescheduledSubtitle:
        "Esta sesión tiene un nuevo horario. La invitación actualizada va adjunta.",
      expertReminder24hSubtitle: "Tiene una sesión dentro de 24 horas.",
      expertReminder1hSubtitle: "Tiene una sesión dentro de 1 hora.",
      expertRequestDeclinedSubtitle:
        "Ha rechazado esta solicitud. El miembro recibe el reembolso completo y el horario vuelve a estar libre.",
      expertRequestExpiredSubtitle:
        "Esta solicitud no se respondió a tiempo. El miembro recibe el reembolso completo y el horario vuelve a estar libre.",
      greeting: (name: string) => `Hola ${name},`,
      confirmedTitle: "Reserva confirmada",
      confirmedSubtitle:
        "Tu sesión está reservada. La invitación de calendario está adjunta.",
      requestedTitle: "Solicitud de reserva enviada",
      requestedSubtitle:
        "El experto tiene 24 horas, o hasta la sesión si es antes, para aceptar. No recibirás el enlace de acceso hasta que acepte. Un rechazo o el fin del plazo reembolsa el 100%.",
      requestAcceptedTitle: "Solicitud de reserva aceptada",
      requestAcceptedSubtitle:
        "El experto aceptó tu solicitud. La invitación de calendario está adjunta.",
      requestDeclinedTitle: "Solicitud de reserva rechazada",
      requestDeclinedSubtitle:
        "El experto rechazó esta solicitud. El reembolso total está en camino y el hueco queda libre.",
      requestExpiredTitle: "Solicitud de reserva caducada",
      requestExpiredSubtitle:
        "El experto no respondió a tiempo. El reembolso total está en camino y el hueco queda libre.",
      expertRequestedTitle: "Nueva solicitud de reserva",
      expertRequestedSubtitle:
        "Un miembro pidió reservar. Acepta o rechaza en 24 horas, o antes de la sesión si es antes.",
      rescheduledTitle: "Reserva Reprogramada",
      rescheduledSubtitle:
        "Una sesión ha sido reprogramada. La invitación de calendario actualizada está adjunta.",
      cancelledTitle: "Reserva Cancelada",
      cancelledSubtitle:
        "Una sesión ha sido cancelada. La invitación de cancelación está adjunta para eliminarla de su calendario.",
      reminder24hTitle: "Recordatorio de sesión (24 h)",
      reminder24hSubtitle: "Tu sesión es en 24 horas.",
      reminder1hTitle: "Recordatorio de sesión (1 h)",
      reminder1hSubtitle: "Tu sesión es en 1 hora.",
      icsHintAdd:
        "Abra el archivo .ics adjunto para agregar este evento a su calendario.",
      icsHintUpdate:
        "Abra el archivo .ics adjunto para actualizar el evento en su calendario.",
      icsHintRemove:
        "Abra el archivo .ics adjunto para eliminar este evento de su calendario.",
      joinCta: "Unirse a la sesión",
      joinHint:
        "Puede entrar desde Eleva hasta 15 minutos antes de que empiece su sesión.",
      expertConfirmedTitle: "Nueva reserva",
      expertConfirmedSubtitle:
        "Un miembro reservó una sesión contigo. La invitación de calendario está adjunta.",
      activateHint:
        "¿Quieres guardar esta sesión en tu Space? Crea tu cuenta Eleva.",
      activateCta: "Crear cuenta",
      calendarCta: "Abrir calendario",
      phoneCallNotice: (phone: string) =>
        `Tu especialista te llamará al ${phone} a la hora de la sesión.`,
      phoneCallNoticeNoNumber:
        "Tu especialista te llamará al número que indicaste al reservar.",
      urgentHelpTitle: "¿Necesitas ayuda urgente?",
      urgentHelp:
        "Si no puede esperar, llama al {emergency}: gratis, de día y de noche, en toda la UE.",
      urgentHelpNational:
        "En España, el {linea024} es la línea gratuita, abierta a cualquier hora, para quien piensa en el suicidio o está preocupado por alguien. En Portugal, esa línea es el {prevention1411}, y el SNS 24 ({sns24}) da consejo de salud por teléfono.",
      openInMaps: "Abrir en Maps",
      videoCall: "Videollamada",
      phoneCall: "Llamada telefónica",
    },
    invoice: {
      blockedTitle: "Tasa de plataforma registrada",
      blockedSubtitle:
        "Registramos esta tasa de plataforma, pero el documento fiscal aún no se ha emitido.",
      skippedTitle: "No se necesitó factura de la tasa de plataforma",
      skippedSubtitle:
        "Este pago no requirió una factura de la tasa de plataforma.",
      pendingTitle: "Factura de la tasa de plataforma en espera",
      pendingSubtitle:
        "Estamos esperando datos fiscales antes de emitir esta factura de la tasa de plataforma.",
      greeting: (name: string) => `Hola ${name},`,
      reasons: {
        toconline_v1_auto_finalize_blocked:
          "La emisión está en pausa hasta que los documentos fiscales estén activos.",
        zero_fee: "Este pago no tuvo tasa de plataforma.",
        iva_lookup_unavailable: "Los datos fiscales aún no están disponibles.",
        generic:
          "Lo intentaremos de nuevo automáticamente. No necesitas hacer nada.",
        genericSkipped: "No se creó un documento fiscal para este pago.",
      },
    },
    payment: {
      failedTitle: "No se pudo completar el pago",
      failedSubtitle:
        "No pudimos completar el pago de esta sesión. Puedes intentarlo de nuevo desde la reserva.",
      receiptTitle: "Pago recibido",
      receiptSubtitle: "Recibimos el pago de esta sesión.",
    },
    partner: {
      approvedTitle: "Tu colegiación está verificada",
      approvedSubtitle:
        "Gracias. Hemos comprobado tu colegiación y los miembros ya pueden encontrar tu perfil.",
      needsChangesTitle: "Necesitamos un cambio en los datos de tu colegiación",
      needsChangesSubtitle:
        "No hemos podido terminar de comprobar tu colegiación. Actualiza tus datos y envíalos de nuevo.",
      rejectedTitle: "No hemos podido verificar tu colegiación",
      rejectedSubtitle:
        "Hemos revisado tus datos y no hemos podido confirmarlos, así que tu perfil no está público. Si algo no está bien, actualízalos y envíalos de nuevo.",
      reasonLabel: "Lo que hemos encontrado",
      cta: "Revisar tu colegiación",
    },
    clinic: {
      verifiedTitle: "Tu clínica está verificada",
      verifiedSubtitle:
        "Gracias. Hemos encontrado la razón social y el NIF de tu clínica en el registro público.",
      needsChangesTitle:
        "Necesitamos un cambio en los datos legales de tu clínica",
      needsChangesSubtitle:
        "No hemos podido terminar de comprobar tu clínica. Corrige los datos y envíalos de nuevo.",
      rejectedTitle: "No hemos podido verificar tu clínica",
      rejectedSubtitle:
        "Hemos comprobado los datos que enviaste y no hemos podido confirmarlos. Si algo no está bien, corrígelos y envíalos de nuevo.",
      clinicLabel: "Clínica",
      reasonLabel: "Lo que hemos encontrado",
      needsChangesStillVerifiedSubtitle:
        "No hemos podido terminar de comprobar los nuevos datos que enviaste. Corrígelos y envíalos de nuevo. Tu clínica sigue verificada con los datos que comprobamos antes.",
      rejectedStillVerifiedTitle:
        "No hemos podido confirmar los nuevos datos de tu clínica",
      rejectedStillVerifiedSubtitle:
        "Hemos comprobado los nuevos datos que enviaste y no hemos podido confirmarlos. Tu clínica sigue verificada con los datos que comprobamos antes. Si los datos legales han cambiado, envía los nuevos desde la página Verificación.",
      ctaCorrect: "Corregir los datos",
      ctaSee: "Ver la verificación de la clínica",
      yourClinic: "tu clínica",
      why: (clinic: string) =>
        `Has recibido este correo porque eres titular o administras ${clinic} en Eleva Care.`,
    },
    team: {
      joinedTitle: (name: string) => `${name} se ha unido a tu clínica`,
      joinedExpert: (name: string, clinic: string) =>
        `${name} ha aceptado tu invitación y ahora es especialista en ${clinic}. Ocupará una plaza de tu plan cuando publique su primer servicio.`,
      joinedAdmin: (name: string, clinic: string) =>
        `${name} ha aceptado tu invitación y ahora administra ${clinic}. Quien administra gestiona el equipo, el perfil de la clínica y la facturación.`,
      leftTitle: (name: string) => `${name} ha dejado tu clínica`,
      leftBody: (name: string, clinic: string) =>
        `${name} ha dejado ${clinic} y ya no tiene acceso a la clínica. Su cuenta de Eleva Care sigue como está.`,
      leftServices: (count: number) =>
        count === 1
          ? "Su servicio publicado se ha retirado de las páginas de tu clínica, así que su plaza vuelve a estar libre."
          : `Sus ${count} servicios publicados se han retirado de las páginas de tu clínica, así que su plaza vuelve a estar libre.`,
      removedTitle: (clinic: string) => `Ya no formas parte de ${clinic}`,
      removedBody: (clinic: string) =>
        `Ya no tienes acceso al espacio de trabajo de ${clinic} en Eleva Care. Tu cuenta de Eleva Care y tu Espacio siguen tal como están.`,
      removedServices: (count: number) =>
        count === 1
          ? "Tu servicio en la clínica se ha retirado de sus páginas."
          : `Tus ${count} servicios en la clínica se han retirado de sus páginas.`,
      removedHelp:
        "Si crees que es un error, habla directamente con la clínica.",
      personLabel: "Persona",
      roleLabel: "Función",
      roleExpert: "Especialista",
      roleAdmin: "Administración",
      ctaTeam: "Abrir el equipo",
      ctaEleva: "Abrir Eleva Care",
      someone: "Alguien",
      theClinic: "la clínica",
      removedWhy: (clinic: string) =>
        `Has recibido este correo porque formabas parte de ${clinic} en Eleva Care.`,
    },
    payout: {
      paidTitle: "Pago enviado",
      paidSubtitle: "Tu payout está en camino a tu cuenta bancaria.",
      approvalTitle: "El payout necesita aprobación",
      approvalSubtitle:
        "Un payout espera revisión del equipo antes de enviarse.",
    },
    crm: {
      followUpDueTitle: "Seguimientos pendientes",
      followUpDueBody: (count: number) =>
        count === 1
          ? "Tienes 1 seguimiento de miembro pendiente. Abre Relaciones para revisarlo."
          : `Tienes ${count} seguimientos de miembros pendientes. Abre Relaciones para revisarlos.`,
    },
    labels: {
      expert: "Especialista",
      free: "Gratuita",
      member: "Miembro",
      service: "Servicio",
      dateTime: "Fecha y Hora",
      mode: "Modalidad",
      location: "Ubicación",
      previous: "Anterior",
      newTime: "Nuevo Horario",
      wasScheduled: "Estaba programada",
      status: "Estado",
      reference: "Referencia",
      reason: "Motivo",
      amount: "Importe",
      cancellationPolicy: "Política de cancelación",
      refund: "Reembolso",
      email: "Email",
      phone: "Teléfono",
      duration: "Duración",
      timezone: "Zona horaria",
      language: "Idioma",
      country: "País",
      price: "Precio",
    },
    subject: {
      clinicVerified: "Tu clínica está verificada",
      clinicNeedsChanges:
        "Necesitamos un cambio en los datos legales de tu clínica",
      clinicRejected: "No hemos podido verificar tu clínica",
      clinicRejectedStillVerified:
        "No hemos podido confirmar los nuevos datos de tu clínica",
      partnerApproved: "Tu colegiación está verificada",
      partnerNeedsChanges:
        "Necesitamos un cambio en los datos de tu colegiación",
      partnerRejected: "No hemos podido verificar tu colegiación",
      newBooking: (member: string, date: string) =>
        `Nueva reserva: ${member} — ${date}`,
      requested: (member: string, date: string) =>
        `Solicitud de reserva: ${member} — ${date}`,
      requestAccepted: (member: string, date: string) =>
        `Solicitud aceptada: ${member} — ${date}`,
      requestDeclined: (member: string, date: string) =>
        `Solicitud rechazada: ${member} — ${date}`,
      requestExpired: (member: string, date: string) =>
        `Solicitud caducada: ${member} — ${date}`,
      rescheduled: (member: string, date: string) =>
        `Reprogramada: ${member} — ${date}`,
      cancelled: (member: string, date: string) =>
        `Cancelada: ${member} — ${date}`,
      reminder24h: (member: string, date: string) =>
        `Recordatorio (24 h): ${member} — ${date}`,
      reminder1h: (member: string, date: string) =>
        `Recordatorio (1 h): ${member} — ${date}`,
      invoiceBlocked:
        "Aún no se pudo emitir la factura de la tasa de plataforma",
      invoiceSkipped: "No hay factura de la tasa de plataforma para este pago",
      invoicePending:
        "La factura de la tasa de plataforma espera datos fiscales",
      paymentFailed: "No se pudo completar el pago",
      paymentReceipt: "Pago recibido",
      payoutPaid: "Pago enviado",
      payoutApprovalRequired: "El payout necesita aprobación",
    },
    modes: {
      online: "Vídeo",
      in_person: "Presencial",
      phone: "Teléfono",
    },
    layout: {
      tagline: "Cuidado, organizado con claridad",
      location: `Eleva Care es un servicio de ${LEGAL_ENTITY_LINE} · ${LEGAL_ENTITY.supportEmail}`,
      footer:
        "Has recibido este correo porque tienes una cuenta activa en Eleva Care.",
    },
  },
} as const

export interface EmailTranslations {
  booking: {
    greeting: (name: string) => string
    expertCancelledSubtitle: string
    bookNewTimeCta: string
    expertCancelledByYouSubtitle: (refunded: boolean) => string
    cancelledByExpertSubject: (expert: string) => string
    cancelledByExpertSubtitle: (expert: string, refunded: boolean) => string
    expertRescheduledSubtitle: string
    expertReminder24hSubtitle: string
    expertReminder1hSubtitle: string
    expertRequestDeclinedSubtitle: string
    expertRequestExpiredSubtitle: string
    confirmedTitle: string
    confirmedSubtitle: string
    requestedTitle: string
    requestedSubtitle: string
    requestAcceptedTitle: string
    requestAcceptedSubtitle: string
    requestDeclinedTitle: string
    requestDeclinedSubtitle: string
    requestExpiredTitle: string
    requestExpiredSubtitle: string
    rescheduledTitle: string
    rescheduledSubtitle: string
    cancelledTitle: string
    cancelledSubtitle: string
    reminder24hTitle: string
    reminder24hSubtitle: string
    reminder1hTitle: string
    reminder1hSubtitle: string
    icsHintAdd: string
    icsHintUpdate: string
    icsHintRemove: string
    joinCta: string
    joinHint: string
    expertConfirmedTitle: string
    expertConfirmedSubtitle: string
    expertRequestedTitle: string
    expertRequestedSubtitle: string
    activateHint: string
    activateCta: string
    calendarCta: string
    phoneCallNotice: (phone: string) => string
    phoneCallNoticeNoNumber: string
    /**
     * Member emails: where to turn when something cannot wait. `{emergency}`,
     * `{sns24}` and the other keys of `URGENT_HELP_NUMBERS` become phone
     * links; the copy never types a number.
     */
    urgentHelp: string
    urgentHelpTitle: string
    /** The national lines this language names. */
    urgentHelpNational: string
    openInMaps: string
    videoCall: string
    phoneCall: string
  }
  invoice: {
    blockedTitle: string
    blockedSubtitle: string
    skippedTitle: string
    skippedSubtitle: string
    pendingTitle: string
    pendingSubtitle: string
    greeting: (name: string) => string
    reasons: {
      toconline_v1_auto_finalize_blocked: string
      zero_fee: string
      iva_lookup_unavailable: string
      generic: string
      genericSkipped: string
    }
  }
  payment: {
    failedTitle: string
    failedSubtitle: string
    receiptTitle: string
    receiptSubtitle: string
  }
  partner: {
    approvedTitle: string
    approvedSubtitle: string
    needsChangesTitle: string
    needsChangesSubtitle: string
    rejectedTitle: string
    rejectedSubtitle: string
    reasonLabel: string
    cta: string
  }
  clinic: {
    verifiedTitle: string
    verifiedSubtitle: string
    needsChangesTitle: string
    needsChangesSubtitle: string
    rejectedTitle: string
    rejectedSubtitle: string
    needsChangesStillVerifiedSubtitle: string
    rejectedStillVerifiedTitle: string
    rejectedStillVerifiedSubtitle: string
    clinicLabel: string
    reasonLabel: string
    ctaCorrect: string
    ctaSee: string
    yourClinic: string
    why: (clinic: string) => string
  }
  team: {
    joinedTitle: (name: string) => string
    joinedExpert: (name: string, clinic: string) => string
    joinedAdmin: (name: string, clinic: string) => string
    leftTitle: (name: string) => string
    leftBody: (name: string, clinic: string) => string
    leftServices: (count: number) => string
    removedTitle: (clinic: string) => string
    removedBody: (clinic: string) => string
    removedServices: (count: number) => string
    removedHelp: string
    personLabel: string
    roleLabel: string
    roleExpert: string
    roleAdmin: string
    ctaTeam: string
    ctaEleva: string
    someone: string
    theClinic: string
    removedWhy: (clinic: string) => string
  }
  payout: {
    paidTitle: string
    paidSubtitle: string
    approvalTitle: string
    approvalSubtitle: string
  }
  crm: {
    followUpDueTitle: string
    followUpDueBody: (count: number) => string
  }
  labels: {
    expert: string
    free: string
    member: string
    service: string
    dateTime: string
    mode: string
    location: string
    previous: string
    newTime: string
    wasScheduled: string
    status: string
    reference: string
    reason: string
    amount: string
    cancellationPolicy: string
    refund: string
    email: string
    phone: string
    duration: string
    timezone: string
    language: string
    country: string
    price: string
  }
  subject: {
    clinicVerified: string
    clinicNeedsChanges: string
    clinicRejected: string
    clinicRejectedStillVerified: string
    partnerApproved: string
    partnerNeedsChanges: string
    partnerRejected: string
    newBooking: (member: string, date: string) => string
    requested: (member: string, date: string) => string
    requestAccepted: (member: string, date: string) => string
    requestDeclined: (member: string, date: string) => string
    requestExpired: (member: string, date: string) => string
    rescheduled: (member: string, date: string) => string
    cancelled: (member: string, date: string) => string
    reminder24h: (member: string, date: string) => string
    reminder1h: (member: string, date: string) => string
    invoiceBlocked: string
    invoiceSkipped: string
    invoicePending: string
    paymentFailed: string
    paymentReceipt: string
    payoutPaid: string
    payoutApprovalRequired: string
  }
  modes: {
    online: string
    in_person: string
    phone: string
  }
  layout: {
    tagline: string
    location: string
    footer: string
  }
}

export function getEmailTranslations(locale: EmailLocale): EmailTranslations {
  return translations[locale] ?? translations.en
}
