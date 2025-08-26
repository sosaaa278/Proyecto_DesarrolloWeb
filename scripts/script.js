document.addEventListener("DOMContentLoaded", () => {
  console.log("Welcome!!!");

  // =====================================================
  // 📌 CONSTANTES Y SELECTORES
  // =====================================================

  // Cards iniciales
  const cards = [
    {
      image:
        "https://tse4.mm.bing.net/th/id/OIP.woYP2wQJkJ0jEdZGHxJcgAAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
      description: "scrappy doo",
    },
    {
      image:
        "https://fbi.cults3d.com/uploaders/41050705/illustration-file/d9655d2f-c8e8-46f6-9965-44e9b4982c07/tung-tung-tung-sahur.jpg",
      description: "tung tung tung sahur",
    },
    {
      image:
        "https://tse4.mm.bing.net/th/id/OIP.PE1GDIneu5n0PEUk7-LAsQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
      description: "tralalero tralala",
    },
  ];

  // Selectores generales
  const placeGalleryList = document.querySelector(".places-gallery__list");
  const template = document.querySelector("#template-place-card");
  const modalNewPlace = document.getElementById("modal-add-place");
  const modalEditProfile = document.getElementById("modal-edit-profile");
  const travelerProfileAddPlaceBtn = document.querySelector(
    ".traveler-profile__add-place-btn"
  );
  const travelerProfileName = document.querySelector(".traveler-profile__name");
  const travelerProfileBio = document.querySelector(".traveler-profile__bio");
  const buttonEdit = document.querySelector("#button-edit");
  const modalsClose = document.querySelectorAll(".modal__close");
  const modalForms = Array.from(document.querySelectorAll(".modal__form"));

  // =====================================================
  // 📌 FUNCIONES DE VALIDACIÓN DE FORMULARIOS
  // =====================================================

  /**
   * Verifica si algún input del modal es inválido.
   * @param {HTMLElement[]} modalInputs - Inputs del modal
   * @returns {boolean}
   */
  const validarBoton = (modalInputs) => {
    return modalInputs.some((inputElement) => {
      return !inputElement.validity.valid;
    });
  };

  /**
   * Configura la validación de los formularios dentro de los modales.
   */
  const configurarValidacion = () => {
    modalForms.forEach((modalForm) => {
      const modalInputs = Array.from(
        modalForm.querySelectorAll(".modal__input")
      );
      const modalButton = modalForm.querySelector(".modal__button");

      // Estado inicial del botón
      modalButton.disabled = validarBoton(modalInputs);

      // Escuchar cambios en los inputs
      modalInputs.forEach((modalInput) => {
        modalInput.addEventListener("input", () => {
          const modalError = modalForm.querySelector(
            "#" + modalInput.id + "-error"
          );

          if (!modalInput.validity.valid) {
            modalError.textContent = "Hay un error";
            modalError.classList.add("modal__error_visible");
            modalButton.disabled = true;
          } else {
            modalError.textContent = "";
            modalError.classList.remove("modal__error_visible");

            // Habilitar si todo está válido
            if (!validarBoton(modalInputs)) {
              modalButton.disabled = false;
            }
          }
        });
      });
    });
  };

  // =====================================================
  // 📌 FUNCIONES PARA CARDS
  // =====================================================

  /**
   * Crea una nueva card a partir de los datos.
   * @param {Object} card - Objeto con {image, description}
   */
  const createCard = (card) => {
    const placeElement = template.content.cloneNode(true);
    const cardImage = placeElement.querySelector(".place-card__image");
    const cardTitle = placeElement.querySelector(".place-card__title");

    cardImage.src = card.image;
    cardImage.alt = card.description;
    cardTitle.textContent = card.description;

    // Like
    placeElement
      .querySelector(".place-card__like-button")
      .addEventListener("click", (e) => {
        e.target.classList.toggle("place-card__like-button_active");
      });

    // Delete
    placeElement
      .querySelector(".place-card__delete-button")
      .addEventListener("click", (evt) => {
        evt.target.closest(".place-card").remove();
      });

    placeGalleryList.appendChild(placeElement);
  };

  /**
   * Renderiza todas las cards iniciales.
   */
  const renderInitialCards = () => {
    cards.forEach(createCard);
  };

  // =====================================================
  // 📌 FUNCIONES PARA MODALES
  // =====================================================

  /**
   * Abre un modal.
   * @param {HTMLElement} modal - Modal a abrir
   */
  const openModal = (modal) => {
    modal.classList.add("modal_is-opened");
  };

  /**
   * Cierra un modal.
   * @param {HTMLElement} modal - Modal a cerrar
   */
  const closeModal = (modal) => {
    modal.classList.remove("modal_is-opened");
  };

  // =====================================================
  // 📌 EVENTOS
  // =====================================================

  // Renderizar cards iniciales
  renderInitialCards();

  // Validación de formularios
  configurarValidacion();

  // Abrir modal para nueva card
  travelerProfileAddPlaceBtn.addEventListener("click", () => {
    openModal(modalNewPlace);
  });

  // Abrir modal editar perfil
  buttonEdit.addEventListener("click", () => {
    openModal(modalEditProfile);

    // Rellenar inputs con info actual
    document.getElementById("edit-name").value =
      travelerProfileName.textContent;
    document.getElementById("edit-bio").value = travelerProfileBio.textContent;
  });

  // Cerrar modales con botón cerrar
  modalsClose.forEach((modalClose) => {
    modalClose.addEventListener("click", (evt) => {
      const modal = evt.target.closest(".modal");
      closeModal(modal);
    });
  });

  // Agregar nueva card desde formulario
  modalNewPlace.querySelector("form").addEventListener("submit", (evt) => {
    evt.preventDefault();

    const imageInput = document.getElementById("place-image-url").value;
    const titleInput = document.getElementById("place-title").value;

    if (!imageInput || !titleInput) {
      alert("Completa todos los campos.");
      return;
    }

    createCard({ image: imageInput, description: titleInput });
    evt.target.reset();
    closeModal(modalNewPlace);
  });

  // Guardar cambios del perfil
  modalEditProfile.querySelector("form").addEventListener("submit", (evt) => {
    evt.preventDefault();
    travelerProfileName.textContent =
      document.getElementById("edit-name").value;
    travelerProfileBio.textContent = document.getElementById("edit-bio").value;
    closeModal(modalEditProfile);
  });
});
