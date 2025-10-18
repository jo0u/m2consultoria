"use client";

import { MadeWithDyad } from "@/components/made-with-dyad";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, Building2, Users, TrendingUp, FileText, Calculator, BarChart3, MessageCircle } from "lucide-react";
import { useState } from "react";

const Index = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui você pode adicionar a lógica para enviar o formulário
    alert("Mensagem enviada! Entraremos em contato em breve.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const areasAtuacao = [
    {
      icon: <FileText className="h-8 w-8 text-blue-800" />,
      title: "Contabilidade Geral",
      description: "Balanços, DRE, conciliações e relatórios gerenciais."
    },
    {
      icon: <Calculator className="h-8 w-8 text-blue-800" />,
      title: "Fiscal e Tributário",
      description: "Apuração de impostos, declarações fiscais, planejamento e recuperação de créditos."
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-blue-800" />,
      title: "Financeiro",
      description: "Contas a pagar e receber, fluxo de caixa e conciliação bancária."
    },
    {
      icon: <Users className="h-8 w-8 text-blue-800" />,
      title: "Departamento Pessoal",
      description: "Folha de pagamento, admissões, demissões e férias."
    },
    {
      icon: <Building2 className="h-8 w-8 text-blue-800" />,
      title: "Consultoria Empresarial",
      description: "Abertura, regularização e planejamento estratégico de empresas."
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-blue-800" />,
      title: "Gestão e Planejamento",
      description: "Gestão de custos, planejamento fiscal e viabilidade econômica."
    },
    {
      icon: <Users className="h-8 w-8 text-blue-800" />,
      title: "Pessoa Física",
      description: "Imposto de Renda, regularização de CPF e consultoria financeira pessoal."
    }
  ];

  const diferenciais = [
    { icon: "🎯", text: "Atendimento personalizado" },
    { icon: "🔍", text: "Transparência e confiança" },
    { icon: "📋", text: "Soluções completas para empresas e pessoas físicas" },
    { icon: "🚀", text: "Planejamento estratégico e contabilidade consultiva" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-8">
            <h1 className="text-6xl font-bold text-blue-900 mb-4">M2</h1>
            <p className="text-2xl text-blue-800 font-semibold mb-6">
              Seu parceiro confiável em contabilidade e gestão empresarial.
            </p>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
              A M2 Assessoria Contábil e Empresarial oferece soluções completas em contabilidade, fiscal, tributário e consultoria para o crescimento do seu negócio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-3 rounded-full text-lg"
                onClick={() => window.open("https://wa.me/5511970924364", "_blank")}
              >
                Fale conosco no WhatsApp
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-blue-800 text-blue-800 hover:bg-blue-50 px-8 py-3 rounded-full text-lg"
                onClick={() => document.getElementById("servicos")?.scrollIntoView({ behavior: "smooth" })}
              >
                Conheça nossos serviços
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre a M2 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-blue-900 mb-8">Quem Somos</h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              A M2 Assessoria Contábil e Empresarial nasceu com o propósito de oferecer um atendimento transparente, moderno e eficiente. Atuamos com foco na contabilidade consultiva, ajudando nossos clientes a tomarem decisões estratégicas e manterem suas empresas sempre em dia com as obrigações fiscais.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-lg px-4 py-2 bg-blue-100 text-blue-800">
                Confiança
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2 bg-blue-100 text-blue-800">
                Transparência
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2 bg-blue-100 text-blue-800">
                Comprometimento
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Áreas de Atuação */}
      <section id="servicos" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Áreas de Atuação</h2>
            <p className="text-lg text-gray-600">Soluções completas para todas as necessidades do seu negócio</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {areasAtuacao.map((area, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300 bg-white">
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">
                    {area.icon}
                  </div>
                  <CardTitle className="text-xl text-blue-900">{area.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-gray-600">
                    {area.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Nossos Diferenciais</h2>
            <p className="text-lg text-gray-600">O que nos torna seu melhor parceiro</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {diferenciais.map((diferencial, index) => (
              <Card key={index} className="text-center bg-blue-50 border-blue-200">
                <CardContent className="pt-6">
                  <div className="text-4xl mb-4">{diferencial.icon}</div>
                  <p className="text-lg font-medium text-blue-900">{diferencial.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contato */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Entre em Contato</h2>
              <p className="text-xl text-blue-100">Estamos prontos para ajudar seu negócio crescer</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Informações de Contato */}
              <div>
                <h3 className="text-2xl font-semibold mb-6">Informações de Contato</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-6 w-6 text-blue-300" />
                    <span>contato.m2contabil@gmail.com</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-6 w-6 text-blue-300" />
                    <span>(11) 97092-4364</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MessageCircle className="h-6 w-6 text-blue-300" />
                    <span>Atendimento Online</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Building2 className="h-6 w-6 text-blue-300" />
                    <span>@m2.assessoriacontabil</span>
                  </div>
                </div>
                
                <div className="mt-8">
                  <Button 
                    size="lg" 
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    onClick={() => window.open("https://wa.me/5511970924364", "_blank")}
                  >
                    Fale conosco no WhatsApp
                  </Button>
                </div>
              </div>

              {/* Formulário de Contato */}
              <div>
                <h3 className="text-2xl font-semibold mb-6">Envie uma Mensagem</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Seu nome"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg bg-blue-800 border border-blue-700 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Seu e-mail"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg bg-blue-800 border border-blue-700 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Seu telefone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg bg-blue-800 border border-blue-700 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <textarea
                      name="message"
                      placeholder="Sua mensagem"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg bg-blue-800 border border-blue-700 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      required
                    />
                  </div>
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    Enviar Mensagem
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Flutuante */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button 
          size="lg" 
          className="bg-green-600 hover:bg-green-700 text-white rounded-full p-4 shadow-lg"
          onClick={() => window.open("https://wa.me/5511970924364", "_blank")}
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>

      {/* Rodapé */}
      <footer className="bg-blue-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h3 className="text-2xl font-bold">M2</h3>
              <p className="text-blue-200 mt-2">Assessoria Contábil e Empresarial</p>
            </div>
            <div className="flex flex-wrap justify-center gap-6 mb-6 md:mb-0">
              <a href="#" className="hover:text-blue-200 transition-colors">Home</a>
              <a href="#servicos" className="hover:text-blue-200 transition-colors">Serviços</a>
              <a href="#" className="hover:text-blue-200 transition-colors">Contato</a>
              <a href="#" className="hover:text-blue-200 transition-colors">Política de Privacidade</a>
            </div>
            <div className="text-center md:text-right">
              <p className="text-blue-200">© 2024 M2 Assessoria Contábil. Todos os direitos reservados.</p>
            </div>
          </div>
        </div>
      </footer>

      <MadeWithDyad />
    </div>
  );
};

export default Index;